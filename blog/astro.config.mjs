// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  markdown: {
    // Use github-dark theme for all markdown code blocks (matches CodeBlock component)
    shikiConfig: {
      theme: "github-dark",
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
