import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));

export default defineConfig({
  root,
  publicDir: false,
  plugins: [
    {
      name: "offline-file-compatibility",
      enforce: "pre",
      transform(source, id) {
        const normalized = id.replaceAll("\\", "/");
        if (normalized.endsWith("/pages/Home.tsx")) {
          return source.replaceAll(
            "window.history.replaceState(",
            'window.location.protocol !== "file:" && window.history.replaceState('
          );
        }
        return null;
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.join(root, "client/src"),
      "@shared": path.join(root, "shared"),
      "@assets": path.join(root, "attached_assets"),
    },
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: path.join(root, "dist/offline"),
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    minify: "esbuild",
    lib: {
      entry: path.join(root, "offline/main.tsx"),
      name: "ManyThinksOffline",
      formats: ["iife"],
      fileName: () => "many-thinks.js",
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
