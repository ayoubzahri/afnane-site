// @ts-check
import { defineConfig } from "astro/config";

// Site 100 % statique : `npm run build` produit le dossier dist/,
// publié sur GitHub Pages (recette) puis sur LWS (production).
// BASE_PATH sert uniquement à la recette GitHub Pages (ex. "/afnane-site").
export default defineConfig({
  site: "https://afnane.lu",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
  output: "static",
  build: { format: "directory" },
  image: { responsiveStyles: false },
});
