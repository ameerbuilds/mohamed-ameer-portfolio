import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    target: "es2020",

    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replace(/\\/g, "/");

          if (!path.includes("/node_modules/")) {
            return;
          }

          if (
            /\/node_modules\/(react|react-dom|scheduler)\//.test(path)
          ) {
            return "react-core";
          }

          if (
            path.includes("/node_modules/framer-motion/")
          ) {
            return "motion-engine";
          }

          if (
            path.includes("/node_modules/@emailjs/")
          ) {
            return "communication";
          }
        },
      },
    },
  },
});
