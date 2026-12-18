import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import runner from "./server/runner.mjs";

export default defineConfig({
  plugins: [react(), runner()],
  // runs/ holds generated sites; writing their .html files must never trigger a full page reload of Gitobe itself
  server: { port: 5174, host: "127.0.0.1", watch: { ignored: ["**/runs/**", "**/dist/**"] } },
});
