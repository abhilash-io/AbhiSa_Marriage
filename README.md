# Interactive Royal Celestial Wedding Invitation

An elegant, responsive React frontend wedding invitation built around a dark velvet, antique gold, and Vedic constellation theme. Features a royal pull-thread parchment scroll entrance, sacred Sanskrit shlokas, scroll-reactive 3D perspective geometry, a daily Vedic Rashi & 27-Nakshatra sky with shooting stars, bilingual English/Hindi support, an interactive RSVP experience, and a gentle Raga Bhupali background melody.

## Key Features

- **Royal Pull-Thread Scroll Intro:** Opens with a tied parchment scroll (`Rajpatra`) displaying the *Vakratunda Mahakaya* invocation on the exterior and reveals the *Mangalam Bhagavan Vishnu* shloka when the guest pulls the golden thread or taps to unroll.
- **Vedic Rashi & Nakshatra Sky:** Real-time HTML5 3D canvas rendering today's active sidereal lunar *Rashi* constellation, the *Saptarishi* constellation, the 27-Nakshatra orbital ring, and subtle shooting stars with smooth scroll and pointer parallax.
- **Bilingual Toggle (`English | हिन्दी`):** Instant corner switcher translating every section, countdown label, ceremony, venue, and interactive RSVP prompt between English and Hindi.
- **Scroll-Reactive Ceremony Timeline:** Interactive perspective cards for every ceremony with timings, highlights, celestial/couple illustrations, and direct Google Maps links.
- **Interactive RSVP Flow:** Name-first personalized invitation response with custom borderless couple emotion illustrations and non-overlapping runaway button mechanics for mobile and desktop.
- **Automatic Post-Wedding Mode:** Automatically transitions the live countdown and messages into a "Happily Married" gratitude & blessings view after the final ceremony date.
- **Ambient Dharmik Tune:** Pure Web Audio API *Raga Bhupali* & *Tanpura* melody triggered naturally upon opening the scroll.

## Project Structure

```text
├── index.html                  # Standalone browser-ready entry point (zero build step)
├── package.json                # Project metadata & Vite scripts
├── vite.config.js              # Optional Vite configuration
└── src/
    ├── App.jsx                 # Root state, language, phase tracking & scroll orchestration
    ├── index.css               # Responsive 3D styles, animations & typography
    ├── assets/
    │   └── stickers/           # Borderless transparent PNG couple & celestial illustrations
    ├── data/
    │   ├── weddingData.js      # Couple, parents, ceremonies, venues & bilingual strings
    │   └── rashiSky.js         # 12 Vedic Rashis, Saptarishi & 27 Nakshatras calculator
    └── components/
        ├── Scene3DBackground.jsx
        ├── DharmikMusic.jsx
        ├── LanguageToggle.jsx
        ├── RoyalScrollIntro.jsx
        ├── HeroSection.jsx
        ├── CouplePatrika.jsx
        ├── EventsTimeline.jsx
        ├── VenuesSection.jsx
        ├── RsvpInvitation.jsx
        ├── BlessingsFooter.jsx
        └── WeddingIcons.jsx
```

## Running Locally

Serve the root folder with any static HTTP server:

```bash
python -m http.server 4173
```

Then open `http://localhost:4173/` in your browser.

## Deployment (Free Static Hosting)

No build command is required:
- **Netlify / Cloudflare Pages / Vercel:** Connect your Git repository, leave the **Build command** empty, and set the **Publish directory** to `.` (or `/`).
- **GitHub Pages:** Enable Pages in repository **Settings -> Pages -> Deploy from a branch** (`main` / `/ (root)`).
