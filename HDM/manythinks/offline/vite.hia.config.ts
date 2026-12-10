import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import path from "node:path";

// One classic script and one stylesheet. The Academy's page swap (js/app.js)
// runs scripts as classic scripts, so an ES-module build arrives blank.
const root = fileURLToPath(new URL("../", import.meta.url));

export default defineConfig({
  root,
  base: "./",
  publicDir: false,
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.join(root, "client/src") } },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: path.join(root, "dist/hia"),
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    modulePreload: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: path.join(root, "offline/hia.tsx"),
      output: {
        format: "iife",
        name: "ManyThinks",
        inlineDynamicImports: true,
        entryFileNames: "many-thinks.js",
        assetFileNames: asset =>
          asset.names?.some(n => n.endsWith(".css"))
            ? "many-thinks.css"
            : "[name][extname]",
      },
    },
  },
});
