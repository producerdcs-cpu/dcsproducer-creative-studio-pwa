import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // O alias @/ é resolvido pelos paths do tsconfig.json (Vite 8: tsconfigPaths).
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    // A ordem importa: tanstackStart() SEMPRE antes do plugin React,
    // senão a geração de rotas e a compilação das server functions falham.
    tanstackStart(),
    // Adaptador de servidor para deploy na Vercel (Nitro). Sem ele, o build
    // passa, mas a prévia/produção serve 404 nas rotas e nas server functions.
    nitro(),
    react(),
    VitePWA({
      registerType: "autoUpdate",
      // Com TanStack Start + Nitro, os arquivos do cliente vão para
      // .output/public (o outDir padrão "dist" só receberia o SW vazio,
      // sem os JS/CSS do app no precache). O SW precisa morar junto
      // dos arquivos que ele precacheia e do manifest.
      outDir: ".output/public",
      includeAssets: ["favicon.svg", "icons-icon-*.{svg,png}"],
      manifest: {
        name: "DcsProducer® Creative Studio",
        short_name: "Creative Studio",
        description: "Núcleo pessoal DcsProducer® — governança AEGIS, labs e ferramentas",
        theme_color: "#0A0A0A",
        background_color: "#0A0A0A",
        display: "standalone",
        orientation: "portrait-primary",
        start_url: "/",
        icons: [
          {
            src: "/icons-icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons-icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons-icon-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
          {
            src: "/icons-icon-192.svg",
            sizes: "192x192",
            type: "image/svg+xml",
            purpose: "any",
          },
          {
            src: "/icons-icon-512.svg",
            sizes: "512x512",
            type: "image/svg+xml",
            purpose: "any",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2}"],
      },
    }),
  ],
});
