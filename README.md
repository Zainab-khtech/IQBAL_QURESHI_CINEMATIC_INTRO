# IQBAL QURESHI — Cinematic 3D Intro

Single-screen, fullscreen cinematic brand intro (IQ monogram + IQBAL QURESHI). No second page.
React + TypeScript + Vite + Three.js + React Three Fiber + drei + GSAP + lucide-react.

## Run (Windows / macOS / Linux, Node 18+)
```
npm install
npm run dev      # open the printed local URL
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Customise
- `src/config/branding.ts` — logo text, name, palette
- `src/config/socialLinks.ts` or `.env` (copy `.env.example`) — social URLs. Empty URL = icon shown but not clickable.
- `src/animations/animationConfig.ts` / `introTimeline.ts` — timings and sequence
- `src/config/layout.ts` — logo/podium vertical placement

## Behaviour
- ~13 s intro, then the final composition stays on screen with very subtle idle motion.
- **VIEW INTRO AGAIN** restarts the single master GSAP timeline (no overlapping instances).
- **SKIP INTRO** (during first playback) jumps to the final composition on the same screen.
- `prefers-reduced-motion`: shows the finished composition immediately, no idle motion.
- Mobile (<700px): fewer particles and rings, lower pixel ratio.

## Licensing
- Cormorant Garamond via `@fontsource/cormorant-garamond` — SIL Open Font License 1.1.
- All 3D geometry is generated in code; no external images, models or HDRIs are loaded.
- Social "icons" are simple text badges, not brand logos or trademarked artwork.
