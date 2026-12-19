import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
export default defineConfig({
  plugins: [tailwindcss(), viteSingleFile()],
  base: "./",
  esbuild: { jsx: "automatic" },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        // The game only runs on the client. Motion includes React server-client boundaries.
        if (
          warning.code === "MODULE_LEVEL_DIRECTIVE" &&
          warning.id?.includes("framer-motion")
        )
          return;
        warn(warning);
      },
    },
  },
});
