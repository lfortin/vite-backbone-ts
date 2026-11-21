// vite-basic.visualizer.config.ts
import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [nitro()],
  nitro: {
    serverDir: "./server",
    renderer: {
      template: "./index-basic.html", // Path to HTML template file
    },
  },
  build: {
    rolldownOptions: {
      // Define the custom entry point here
      input: {
        main: "index-basic.html",
      },
      plugins: [
        visualizer({
          open: true, // Set to false if you don't want it to auto-open
          filename: "dist/stats.html",
          gzipSize: true,
          brotliSize: true,
        }),
      ],
    },
  },
});
