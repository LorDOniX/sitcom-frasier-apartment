/**
 * URL souboru z public/. Cesty v kódu a datech (furniture.json, levels.json) jsou psané od kořene ('/models/…'),
 * web ale může běžet v podsložce (base './' ve vite.config.ts, https://app.makuderovi.cz/sitcom-frasier-apartment/).
 */
export const assetUrl = (path: string) =>
  path.startsWith('/') && !path.startsWith('//') ? import.meta.env.BASE_URL + path.slice(1) : path;
