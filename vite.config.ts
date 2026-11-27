import { defineConfig } from 'vite';

export default defineConfig({
  // relativni cesty - build funguje v libovolne slozce (https://app.makuderovi.cz/sitcom-frasier-apartment/, npm run upload),
  // soubory z public/ se nacitaji pres assetUrl (src/asset-url.ts)
  base: './',
  build: {
    // three.js do vlastního souboru: mění se jen při aktualizaci knihovny, prohlížeč ho má v cache
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }],
        },
      },
    },
    chunkSizeWarningLimit: 800,
  },
});
