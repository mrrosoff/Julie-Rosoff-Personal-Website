import { renderToStaticMarkup } from "react-dom/server";

import App from "./components/App";
import { SITE_URL } from "./content";
import { llmsText } from "./llms";
import { structuredData } from "./structuredData";
import { HOME, PATHS, TOPICS } from "./topics";

/** Fills index.html, the template every page shares. Pages ship as plain HTML with no JavaScript. */
export function renderPage(template: string, path: string) {
    const topic = TOPICS.find((candidate) => candidate.path === path);
    const { title, description } = topic ?? HOME;
    const values: Record<string, string> = {
        title,
        description,
        url: `${SITE_URL}${topic?.path ?? HOME.path}`,
        structuredData: JSON.stringify(structuredData(topic)).replaceAll("<", "\\u003c"),
        body: renderToStaticMarkup(<App topic={topic} />)
    };
    return template.replace(/{{(\w+)}}/g, (_, key: string) => values[key]);
}

export function renderSite(template: string) {
    return {
        ...Object.fromEntries(
            PATHS.map((path) => [
                path === HOME.path ? "index.html" : `${path.slice(1)}.html`,
                renderPage(template, path)
            ])
        ),
        "llms.txt": llmsText(),
        "sitemap.xml": sitemap()
    };
}

function sitemap() {
    const urls = PATHS.map((path) => `    <url><loc>${SITE_URL}${path}</loc></url>`).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
