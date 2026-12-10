import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
// Source entry is app.html. `npm run build` inlines everything and copies the result to the root index.html,
// so index.html is always the finished site and opens by double-click / GitHub Pages.
export default defineConfig({ base: './', plugins: [react(), tailwindcss(), viteSingleFile()], build: { rollupOptions: { input: 'app.html' } } })
