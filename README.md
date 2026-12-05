# Khizar Hayyat Zafar portfolio

A one-page portfolio built with React and Vite. The hero redraws the GitHub avatar as a grid of dots that light up under the cursor.

## Run it

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

## Edit the content

Everything the page says lives in `src/data/profile.js`: intro, links, projects, services, tools and timeline.

To change the portrait, replace `src/assets/portrait.webp` with a square crop of your face, about 512px (the dots only sample a ~124 dot grid, so a larger file only slows the page), and set `person.avatarCrop` to `[0, 0, <its width>]`. The tab icon is `public/favicon.png`. The dot renderer drops blue backdrop pixels, so a photo on a plain blue or dark background works best; on other backgrounds, adjust the `subject` calculation in `src/components/DotPortrait.jsx`.

## Build and deploy

```powershell
npm run build
```

The site builds to `dist/`. To publish on Vercel: push this folder to a GitHub repository, import it at vercel.com/new, and keep the detected Vite settings (build command `npm run build`, output `dist`).

## Structure

- `src/components/DotPortrait.jsx`: the canvas portrait
- `src/components/Services.jsx`: the service tabs (arrow keys move between them)
- `src/components/Work.jsx` and `Visuals.jsx`: projects and their diagrams
- `src/styles/tokens.css`: colors, type scale and spacing
- `src/styles/global.css`: layout and components

Motion respects the system's reduced-motion setting, and the button in the bottom-right corner pauses it.
