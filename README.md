# Interactive Royal Wedding Invitation Website

An elegant, responsive React frontend wedding invitation featuring a sealed royal envelope entrance, sacred Sanskrit shlokas, scroll-reactive 3D perspective geometry, a daily Vedic Rashi starry sky, an interactive RSVP experience, and a soothing Web Audio Raga Bhupali background melody.

## Key Features

- **Sealed Royal Envelope Intro:** Opens with a wax-sealed envelope displaying the *Vakratunda Mahakaya* invocation on the exterior and reveals the *Mangalam Bhagavan Vishnu* shloka inside upon clicking or tapping.
- **Vedic Rashi Night Sky:** Real-time HTML5 3D canvas rendering today's active sidereal lunar *Rashi* constellation and surrounding zodiac stars with smooth cursor and scroll parallax.
- **Scroll-Reactive Ceremony Timeline:** Interactive perspective cards for every wedding ceremony with timings, highlights, and direct Google Maps venue links.
- **Interactive RSVP Flow:** Name-first personalized invitation response designed for both mobile touchscreens and desktop browsers, complete with celebratory emoji confetti and a personalized invitation keepsake card.
- **Automatic Post-Wedding Mode:** Automatically transitions the live countdown and messages into a "Happily Married" gratitude & blessings experience after the final ceremony date.
- **Ambient Dharmik Background Tune:** Pure Web Audio API *Raga Bhupali* & *Tanpura* melody that starts gracefully upon opening the envelope, with a discreet corner mute/play toggle.

## Project Structure

```text
├── index.html                  # Standalone browser-ready entry point (zero build step)
├── package.json                # Project metadata & Vite scripts
├── vite.config.js              # Optional Vite configuration
└── src/
    ├── App.jsx                 # Root state, phase tracking & scroll orchestration
    ├── index.css               # Responsive 3D styles, animations & typography
    ├── data/
    │   ├── weddingData.js      # Couple, parents, ceremonies, venues & phase logic
    │   └── rashiSky.js         # 12 Vedic Rashis & 27 Nakshatras sky calculator
    └── components/
        ├── Scene3DBackground.jsx
        ├── DharmikMusic.jsx
        ├── EnvelopeIntro.jsx
        ├── HeroSection.jsx
        ├── CouplePatrika.jsx
        ├── EventsTimeline.jsx
        ├── VenuesSection.jsx
        ├── RsvpInvitation.jsx
        ├── BlessingsFooter.jsx
        └── WeddingIcons.jsx
```

## Customization

To adapt this template for another celebration, update the details in `src/data/weddingData.js`:
- **Couple & Parents:** Edit `COUPLE` (`monogram`, `groom`, `bride`, parent names, and shlokas).
- **Wedding Dates & Auto-Transition:** Update `WEDDING_START_MS` and `WEDDING_END_MS`.
- **Ceremonies & Venues:** Update `WEDDING_FUNCTIONS` and `VENUES` (addresses and Google Maps URLs).

## Running Locally

Because `index.html` loads React and transpiles JSX directly in the browser, you only need any static HTTP server:

```bash
python -m http.server 4173
```

Then open `http://localhost:4173/` in your browser.

## Deployment (Free Static Hosting)

No build command is required:
- **Netlify / Cloudflare Pages / Vercel:** Connect your Git repository, leave the **Build command** empty, and set the **Publish directory** to `.` (or `/`).
- **GitHub Pages:** Enable Pages in repository **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`).
