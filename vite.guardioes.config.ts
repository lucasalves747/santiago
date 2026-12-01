import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

const root = path.resolve(import.meta.dirname, "guardioes");

export default defineConfig({
  root,
  base: "/guardioes/",
  envDir: import.meta.dirname,
  cacheDir: path.resolve(import.meta.dirname, "node_modules/.vite-guardioes"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public/guardioes"),
    emptyOutDir: true,
  },
  server: { port: 3002 },
});
