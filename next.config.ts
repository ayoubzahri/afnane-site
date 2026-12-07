import type { NextConfig } from "next";

// Site 100 % statique : `next build` produit le dossier `out/`,
// publié sur GitHub Pages (recette) puis sur LWS (production).
// BASE_PATH sert uniquement à la recette GitHub Pages (ex. "/afnane-site").
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
