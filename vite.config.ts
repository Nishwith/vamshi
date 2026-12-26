import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  build: {
    rollupOptions: { output: { manualChunks: { motion: ["framer-motion"] } } },
  },
  plugins: [tailwindcss()],
  esbuild: { jsx: "automatic" },
});
