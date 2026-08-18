import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Women-s-fashion-website/",
  plugins: [react()],
  server: {
    port: 5173,
  },
});
