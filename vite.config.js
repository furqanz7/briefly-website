import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        support: resolve(__dirname, "support.html")
      },
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          scene: ["three", "@react-three/fiber"],
          motion: ["framer-motion"],
          transition: ["@barba/core", "animejs"],
          icons: ["lucide-react"]
        }
      }
    }
  }
});
