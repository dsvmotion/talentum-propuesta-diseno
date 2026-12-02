import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: "/talentum-propuesta-diseno/",
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  build: {
    outDir: "docs",
    emptyOutDir: true,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !/(three-|HeroScene-|gsap-)/.test(dep)),
    },

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("@react-three")) return "three";
          if (id.includes("node_modules/gsap") || id.includes("@gsap/")) return "gsap";
          if (id.includes("node_modules/motion")) return "motion";
        },
      },
    },
  },
});
