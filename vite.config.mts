/// <reference types="vitest/config" />
import { defineConfig, runnerImport } from "vite";
import type { Plugin } from "vite";

type Renderer = { render: () => { body: string; jsonLd: string; llms: string } };

/** Renders the React components to HTML at build time, so crawlers get the full page. */
function prerender(): Plugin {
    const render = async () => {
        const { module } = await runnerImport<Renderer>("./site/render.tsx");
        return module.render();
    };

    return {
        name: "prerender",
        transformIndexHtml: {
            order: "pre",
            handler: async (html) => {
                const { body, jsonLd } = await render();
                return html
                    .replace("<!--structured-data-->", () => jsonLd)
                    .replace("<!--page-->", () => body);
            }
        },
        async generateBundle() {
            const { llms } = await render();
            this.emitFile({ type: "asset", fileName: "llms.txt", source: llms });
        },
        handleHotUpdate({ file, server }) {
            if (/\/site\/.*\.tsx?$/.test(file)) {
                server.ws.send({ type: "full-reload" });
            }
        }
    };
}

export default defineConfig({
    plugins: [prerender()],
    build: { modulePreload: { polyfill: false } },
    server: { port: 3000, strictPort: true, open: true },
    test: {
        include: ["tst/site/**/*.test.{ts,tsx}"],
        environment: "jsdom",
        setupFiles: ["tst/setup.ts"],
        coverage: {
            provider: "v8",
            include: ["site/**/*.{ts,tsx}"],
            thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 }
        }
    }
});
