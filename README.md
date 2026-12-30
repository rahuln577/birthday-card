# Birthday Card Invitation Websites (Two Standalone Demos)

This repository contains **two independent, Netlify-ready birthday invitation websites** built with React, Vite, Tailwind CSS, Framer Motion, and a zero-dependency Web Audio API "Happy Birthday" synthesizer.

## 1. Magical Cartoon Kingdom (`magical-cartoon-kingdom/`)
Bright, pastel rainbow theme with floating clouds, poppable balloons, and waving/blinking Party Bear, Happy Bunny, and Playful Puppy mascots.

```bash
cd magical-cartoon-kingdom
npm install
npm run dev      # Local dev server
npm run build    # Production build -> dist/
```

## 2. Superstar Space Adventure (`superstar-space-adventure/`)
Vibrant starry cosmos theme with interactive twinkling stars, poppable smiling planets, and Astronaut Kitty, Astro Dino, and Friendly Rocket mascots.

```bash
cd superstar-space-adventure
npm install
npm run dev      # Local dev server
npm run build    # Production build -> dist/
```

## Deploying Each Site on Netlify
Each folder includes its own `netlify.toml` and `public/_redirects`. In Netlify, create two separate sites pointing to this repo and set the **Base directory** to:
- Site 1: `magical-cartoon-kingdom`
- Site 2: `superstar-space-adventure`
