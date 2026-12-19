import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import runner from "./server/runner.mjs";

export default defineConfig({
  // keep the dependency cache off the system drive when VITE_CACHE_DIR is set (C: can run out of space)
  cacheDir: process.env.VITE_CACHE_DIR || "node_modules/.vite",
  plugins: [react(), runner()],
  // runs/ holds generated sites; writing their .html files must never trigger a full page reload of Gitobe itself
  server: { port: 5174, host: "127.0.0.1", watch: { ignored: ["**/runs/**", "**/dist/**"] } },
});
