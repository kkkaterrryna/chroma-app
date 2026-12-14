import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { viteSingleFile } from "vite-plugin-singlefile";

// BASE_PATH lets the same build serve from a sub-folder, e.g. GitHub Pages at /chroma/.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  // SINGLE_FILE=1 inlines everything into index.html (handy for uploading through a browser).
  plugins: [react(), tailwindcss(), ...(process.env.SINGLE_FILE ? [viteSingleFile()] : [])],
  build: { chunkSizeWarningLimit: 900 },
  define: {
    __BUILD_ID__: JSON.stringify(Date.now().toString(36)),
    // Where the site lives (e.g. "/chroma/" on GitHub Pages); independent of asset paths.
    __APP_BASE__: JSON.stringify(process.env.BASE_PATH ?? "/"),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
