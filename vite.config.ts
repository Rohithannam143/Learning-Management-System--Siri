import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this repository from a project subpath; Vercel and local builds use "/".
  base: process.env.GITHUB_ACTIONS === "true" ? "/Learning-Management-System--Siri/" : "/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: true,
    globals: true,
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
