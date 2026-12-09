# MYTRIPS website (React + Vite + Tailwind v4)

    npm install
    npm run dev        # develop
    npm run build      # production build -> dist/index.html (single file, opens by double-click)

- `index.html` in the project root is the **source entry** for Vite. Do not overwrite it with `dist/index.html`;
  publish the built file from `dist/` instead (otherwise `npm run build` would rebuild the old bundle, not `src/`).
- Brand colours live in one place: the `@theme` block in `src/styles/index.css` (leaf green, charcoal, white, amber accent).
- Business data lives in `src/data`. Confirm `BIZ.whatsapp` in `src/data/site.js` before launch.
- Photography is loaded from the live site's media library; the full-size original is tried first, then the listed thumbnail.
