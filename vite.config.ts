// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { build as viteBuild, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Builds the standalone embeddable chat widget (embed.js) next to the client assets.
function buildWidgetPlugin(): Plugin {
  return {
    name: "build-widget",
    apply: "build",
    closeBundle: {
      sequential: true,
      async handler() {
        const env = (this as { environment?: { name: string; config: { build: { outDir: string } } } })
          .environment;
        if (env && env.name !== "client") return;
        const outDir = env?.config.build.outDir ?? "dist";
        console.log("[widget] Building embed.js...");
        await viteBuild({
          configFile: false,
          plugins: [react()],
          resolve: { alias: { "@": path.resolve(process.cwd(), "./src") } },
          define: { "process.env.NODE_ENV": JSON.stringify("production") },
          build: {
            lib: {
              entry: path.resolve(process.cwd(), "src/embed/index.tsx"),
              name: "KernelWidget",
              formats: ["iife"],
              fileName: () => "embed.js",
            },
            outDir,
            emptyOutDir: false,
            rollupOptions: { output: { inlineDynamicImports: true } },
          },
          logLevel: "warn",
        });
        console.log("[widget] embed.js built successfully");
      },
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [buildWidgetPlugin()],
    // react-helmet-async ships CJS as "main"; bundle it for SSR so named exports resolve.
    ssr: { noExternal: ["react-helmet-async"] },
  },
});
