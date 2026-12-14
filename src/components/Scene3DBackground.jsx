import React, { useEffect, useRef } from 'react';
import {
  RASHI_CONSTELLATIONS,
  SAPTARISHI_EDGES,
  SAPTARISHI_STARS,
  getTodaysCelestialInfo,
} from '../data/rashiSky';

export default function Scene3DBackground({ scrollProgress }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    scrollY: 0,
    targetScrollY: 0,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
  });

  useEffect(() => {
    const onScroll = () => {
      stateRef.current.targetScrollY = window.scrollY;
    };
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      stateRef.current.targetMouseX = nx;
      stateRef.current.targetMouseY = ny;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const celestial = getTodaysCelestialInfo(new Date());
    const activeRashiIdx = celestial.rashiIndex;
    const activeNakIdx = celestial.nakshatraIndex;

    const skyStars = Array.from({ length: 170 }, (_, i) => ({
      x: (Math.random() - 0.5) * 1900,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1100 + 140,
      size: Math.random() * 2.1 + 0.7,
      speedZ: Math.random() * 0.22 + 0.06,
      phase: Math.random() * Math.PI * 2,
      kind: i % 8 === 0 ? 'petal' : i % 4 === 0 ? 'gold' : 'star',
    }));

    const project3D = (x, y, z, fov = 680) => {
      const scale = fov / (fov + z);
      return {
        sx: width / 2 + x * scale,
        sy: height / 2 + y * scale,
        scale,
      };
    };

    const rotatePoint = (x, y, z, rx, ry, rz) => {
      const y1 = y * Math.cos(rx) - z * Math.sin(rx);
      const z1 = y * Math.sin(rx) + z * Math.cos(rx);
      const x2 = x * Math.cos(ry) + z1 * Math.sin(ry);
      const z2 = -x * Math.sin(ry) + z1 * Math.cos(ry);
      const x3 = x2 * Math.cos(rz) - y1 * Math.sin(rz);
      const y3 = x2 * Math.sin(rz) + y1 * Math.cos(rz);
      return { x: x3, y: y3, z: z2 };
    };

    const drawStarSparkle = (sx, sy, radius, alpha) => {
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 5.6);
      glow.addColorStop(0, `rgba(255, 246, 204, ${alpha * 0.75})`);
      glow.addColorStop(0.4, `rgba(246, 226, 122, ${alpha * 0.26})`);
      glow.addColorStop(1, 'rgba(246, 226, 122, 0)');
      ctx.beginPath();
      ctx.arc(sx, sy, radius * 5.6, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Subtle 4-point Nakshatra star cross-glint
      const spike = radius * 3.4;
      ctx.beginPath();
      ctx.moveTo(sx - spike, sy);
      ctx.lineTo(sx + spike, sy);
      ctx.moveTo(sx, sy - spike);
      ctx.lineTo(sx, sy + spike);
      ctx.strokeStyle = `rgba(255, 246, 204, ${alpha * 0.55})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    };

    let t = 0;
    let shootingStar = null;

    const spawnShootingStar = () => {
      const startX = Math.random() * width * 0.7 + width * 0.15;
      const startY = Math.random() * height * 0.32 + 20;
      shootingStar = {
        x: startX,
        y: startY,
        vx: (Math.random() > 0.5 ? 1 : -1) * (6.5 + Math.random() * 3.5),
        vy: 2.8 + Math.random() * 2.2,
        life: 0,
        maxLife: 46,
      };
    };

    const render = () => {
      t += 1;
      const s = stateRef.current;
      const prevScroll = s.scrollY;
      s.scrollY += (s.targetScrollY - s.scrollY) * 0.08;
      const scrollVelocity = s.scrollY - prevScroll;
      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06;
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 680;
      const scrollAngle = s.scrollY * 0.001;
      const gentleDrift = Math.sin(t * 0.004) * 0.06;
      const skyRx = s.mouseY * 0.14 + gentleDrift + (isMobile ? 0.16 : 0.08);
      const skyRy = s.mouseX * 0.18 + scrollAngle * 0.65 + t * 0.00025;
      const skyRz = t * 0.00035 + scrollAngle * 0.22;

      // 1. 27-Nakshatra Celestial Ecliptic Ring (Taramandal Wheel)
      const bhachakraRadius = isMobile ? width * 0.52 : Math.min(width, height) * 0.48 + 160;
      const nakPts = [];
      for (let n = 0; n < 27; n++) {
        const ang = ((n - activeNakIdx) / 27) * Math.PI * 2 + scrollAngle * 0.35 + t * 0.0002;
        const bx = Math.sin(ang) * bhachakraRadius;
        const by = Math.cos(ang) * (bhachakraRadius * (isMobile ? 0.46 : 0.34)) - (isMobile ? height * 0.14 : 20);
        const bz = 360 + Math.cos(ang) * 180;
        const proj = project3D(bx - s.mouseX * 55, by - s.mouseY * 45, bz);
        nakPts.push({ ...proj, isCurrent: n === activeNakIdx, idx: n });
      }

      // Faint Bhachakra orbital path
      ctx.beginPath();
      nakPts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.closePath();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.11)';
      ctx.setLineDash([4, 7]);
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.setLineDash([]);

      // 27 Nakshatra beads along the wheel
      nakPts.forEach((p) => {
        const r = (p.isCurrent ? 3.2 : 1.35) * p.scale;
        if (p.isCurrent) {
          drawStarSparkle(p.sx, p.sy, r, 0.88);
        }
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.9, r), 0, Math.PI * 2);
        ctx.fillStyle = p.isCurrent ? 'rgba(255, 245, 200, 0.92)' : 'rgba(246, 226, 122, 0.34)';
        ctx.fill();
      });

      // 2. Saptarishi Mandal (Seven Sages) in the upper celestial dome
      const saptaScale = isMobile ? width * 0.24 : Math.min(width, height) * 0.2;
      const saptaCenterX = isMobile ? -width * 0.22 : -width * 0.28;
      const saptaCenterY = isMobile ? -height * 0.32 : -height * 0.26;
      const saptaProj = SAPTARISHI_STARS.map(([sxNorm, syNorm, mag], idx) => {
        const rot = rotatePoint(
          sxNorm * saptaScale,
          syNorm * saptaScale,
          Math.cos(idx) * 18,
          skyRx * 0.5,
          skyRy * 0.4,
          0.12
        );
        return {
          ...project3D(saptaCenterX + rot.x - s.mouseX * 45, saptaCenterY + rot.y - s.mouseY * 35, 290 + rot.z),
          mag,
        };
      });

      ctx.beginPath();
      SAPTARISHI_EDGES.forEach(([a, b]) => {
        ctx.moveTo(saptaProj[a].sx, saptaProj[a].sy);
        ctx.lineTo(saptaProj[b].sx, saptaProj[b].sy);
      });
      ctx.strokeStyle = 'rgba(255, 240, 194, 0.16)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      saptaProj.forEach((p, idx) => {
        const r = p.mag * 0.85 * p.scale;
        const alpha = 0.68 + Math.sin(t * 0.03 + idx) * 0.18;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1, r), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 214, ${alpha})`;
        ctx.fill();
      });

      // 3. Today's Prominent Rashi Constellation + Surrounding 11 Zodiac Rashis
      const wheelRadius = isMobile ? width * 0.44 + 80 : Math.min(width, height) * 0.5 + 190;
      RASHI_CONSTELLATIONS.forEach((rashi, idx) => {
        const isToday = idx === activeRashiIdx;
        const sectorAngle = ((idx - activeRashiIdx) / 12) * Math.PI * 2 + scrollAngle * 0.45 + t * 0.00025;

        const centerX = isToday
          ? (isMobile ? width * 0.14 : width * 0.16) - s.mouseX * 42
          : Math.sin(sectorAngle) * wheelRadius - s.mouseX * 30;
        const centerY = isToday
          ? (isMobile ? -height * 0.24 : -height * 0.14) - s.mouseY * 32
          : Math.cos(sectorAngle) * (wheelRadius * 0.36) - (isMobile ? height * 0.1 : 30);
        const centerZ = isToday ? 150 : 540 + Math.cos(sectorAngle) * 230;

        const constellationScale = isToday
          ? isMobile
            ? width * 0.34
            : Math.min(width, height) * 0.27
          : isMobile
            ? 56
            : 84;

        const projectedStars = rashi.stars.map(([sxNorm, syNorm, mag], sIdx) => {
          const lx = sxNorm * constellationScale;
          const ly = syNorm * constellationScale;
          const lz = Math.sin(sIdx * 1.7 + idx) * (isToday ? 28 : 12);
          const rot = rotatePoint(lx, ly, lz, skyRx, skyRy, skyRz * (isToday ? 0.5 : 1));
          const proj = project3D(centerX + rot.x, centerY + rot.y, centerZ + rot.z);
          return { ...proj, mag, twinkle: Math.sin(t * 0.04 + sIdx * 1.9 + idx) * 0.22 + 0.78 };
        });

        ctx.beginPath();
        rashi.edges.forEach(([a, b]) => {
          const pa = projectedStars[a];
          const pb = projectedStars[b];
          if (!pa || !pb) return;
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
        });
        ctx.strokeStyle = isToday ? 'rgba(246, 226, 122, 0.34)' : 'rgba(212, 175, 55, 0.1)';
        ctx.lineWidth = isToday ? 1.3 : 0.75;
        ctx.stroke();

        projectedStars.forEach((p) => {
          const r = (isToday ? p.mag * 1.2 : p.mag * 0.72) * p.scale;
          const alpha = (isToday ? 0.94 : 0.42) * p.twinkle;

          if (isToday && p.mag >= 2.8) {
            drawStarSparkle(p.sx, p.sy, r, alpha);
          }

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(1, r), 0, Math.PI * 2);
          ctx.fillStyle = isToday
            ? `rgba(255, 248, 220, ${alpha})`
            : `rgba(246, 226, 122, ${alpha})`;
          ctx.fill();
        });
      });

      // 4. Deep-sky Nakshatra Starfield & Floating Gold Dust
      skyStars.forEach((pt) => {
        pt.z -= pt.speedZ + Math.abs(scrollVelocity) * 0.35;
        pt.y += Math.sin(t * 0.015 + pt.phase) * 0.25 - scrollVelocity * 0.1;

        if (pt.z < 60) {
          pt.z = 1220;
          pt.x = (Math.random() - 0.5) * 1900;
          pt.y = (Math.random() - 0.5) * 1400;
        }

        const parallaxX = pt.x - s.mouseX * 120;
        const parallaxY = pt.y - s.mouseY * 95;
        const { sx, sy, scale } = project3D(parallaxX, parallaxY, pt.z);

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) return;

        const r = pt.size * scale * 1.25;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.045 + pt.phase);
        const alpha = Math.min(0.85, Math.max(0.08, (1 - pt.z / 1250) * 0.85)) * twinkle;

        if (pt.kind === 'petal') {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(t * 0.016 + pt.phase);
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 2.1, r * 1.0, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 166, 35, ${alpha * 0.52})`;
          ctx.fill();
          ctx.restore();
        } else if (pt.kind === 'gold') {
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 226, 122, ${alpha * 0.78})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 236, ${alpha * 0.72})`;
          ctx.fill();
        }
      });

      // 5. Subtle Shooting Star across the night sky
      if (!shootingStar && t % 280 === 90) {
        spawnShootingStar();
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life += 1;
        const progress = shootingStar.life / shootingStar.maxLife;
        const starAlpha = Math.sin(progress * Math.PI) * 0.85;
        const tailLen = 9;
        const tx = shootingStar.x - shootingStar.vx * tailLen;
        const ty = shootingStar.y - shootingStar.vy * tailLen;

        const grad = ctx.createLinearGradient(tx, ty, shootingStar.x, shootingStar.y);
        grad.addColorStop(0, 'rgba(246, 226, 122, 0)');
        grad.addColorStop(1, `rgba(255, 248, 220, ${starAlpha})`);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(shootingStar.x, shootingStar.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 236, ${starAlpha})`;
        ctx.fill();

        if (shootingStar.life >= shootingStar.maxLife) {
          shootingStar = null;
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const hueTop = scrollProgress > 0.65 ? 'rgba(217, 56, 30, 0.18)' : 'rgba(212, 175, 55, 0.16)';
  const hueBottom = scrollProgress > 0.4 ? 'rgba(245, 183, 39, 0.14)' : 'rgba(139, 30, 63, 0.22)';

  return (
    <div className="scene3d-backdrop" aria-hidden="true">
      <div
        className="ambient-orb ambient-orb-top"
        style={{ background: `radial-gradient(circle, ${hueTop} 0%, transparent 70%)` }}
      />
      <div
        className="ambient-orb ambient-orb-bottom"
        style={{ background: `radial-gradient(circle, ${hueBottom} 0%, transparent 70%)` }}
      />
      <canvas ref={canvasRef} className="scene3d-canvas" />
    </div>
  );
}
