/// <reference types="vitest/config" />
import { defineConfig, runnerImport } from "vite";
import type { Plugin } from "vite";

type Renderer = {
    renderPage: (template: string, path: string) => string;
    renderSite: (template: string) => Record<string, string>;
};

const renderer = async () => (await runnerImport<Renderer>("./site/render.tsx")).module;

/** Renders the React components to HTML, so crawlers get the full text of every page. */
function prerender(): Plugin[] {
    return [
        {
            name: "prerender-dev",
            apply: "serve",
            transformIndexHtml: async (html, { originalUrl = "/" }) =>
                (await renderer()).renderPage(html, originalUrl.split(/[?#]/)[0]),
            handleHotUpdate({ file, server }) {
                if (/\/site\/.*\.tsx?$/.test(file)) {
                    server.ws.send({ type: "full-reload" });
                }
            }
        },
        {
            name: "prerender-build",
            apply: "build",
            enforce: "post",
            generateBundle: {
                order: "post",
                async handler(_, bundle) {
                    const template = bundle["index.html"];
                    if (template.type !== "asset") {
                        throw Error("Missing index.html");
                    }
                    const site = (await renderer()).renderSite(template.source.toString());
                    template.source = site["index.html"];
                    for (const [fileName, source] of Object.entries(site)) {
                        if (fileName !== "index.html") {
                            this.emitFile({ type: "asset", fileName, source });
                        }
                    }
                }
            }
        }
    ];
}

export default defineConfig({
    plugins: [prerender()],
    server: { port: 3000, strictPort: true, open: true },
    test: { include: ["tst/site/**/*.test.ts"] }
});
