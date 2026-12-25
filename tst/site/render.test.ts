import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import { FEES, INSURANCE, LICENSE, PRACTICE, QUESTIONS, SPECIALTIES } from "../../site/content";
import { renderSite } from "../../site/render";
import { HOME, TOPICS } from "../../site/topics";

type Graph = { "@graph": Record<string, unknown>[] };

const site: Record<string, string> = renderSite(readFileSync("index.html", "utf8"));
const home = site["index.html"];
const PAGES = [HOME, ...TOPICS];

const html = ({ path }: { path: string }) =>
    site[path === "/" ? "index.html" : `${path.slice(1)}.html`];

function graph(page: string) {
    const json = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(page)?.[1] ?? "";
    return (JSON.parse(json) as Graph)["@graph"];
}

test.each([
    PRACTICE.phone,
    PRACTICE.email,
    LICENSE.number,
    ...SPECIALTIES,
    ...INSURANCE,
    ...QUESTIONS.map(({ question }) => question)
])("puts %s in both the home page and llms.txt", (fact) => {
    expect(home).toContain(fact);
    expect(site["llms.txt"]).toContain(fact);
});

test.each(PAGES)("gives $path its own complete head", (page) => {
    const url = `https://julierosoff.com${page.path}`;

    expect(html(page)).toContain(`<title>${page.title}</title>`);
    expect(html(page)).toContain(`<link rel="canonical" href="${url}" />`);
    expect(html(page)).not.toContain("{{");
    expect(html(page).match(/<h1/g)).toHaveLength(1);
    expect(site["sitemap.xml"]).toContain(`<loc>${url}</loc>`);
});

test.each(PAGES)("keeps the title and description of $path short enough for results", (page) => {
    expect(page.title.length).toBeLessThanOrEqual(65);
    expect(page.description.length).toBeLessThanOrEqual(165);
});

test("describes the person, practice and questions as structured data", () => {
    const nodes = graph(home);

    expect(nodes.map((node) => node["@type"])).toEqual([
        "WebSite",
        "Person",
        "MedicalBusiness",
        "FAQPage"
    ]);
    expect(nodes[2].makesOffer).toHaveLength(FEES.length);
});

test.each(TOPICS)("describes $path as a page by Julie", (topic) => {
    expect(graph(html(topic)).map((node) => node["@type"])).toEqual([
        "WebSite",
        "Person",
        "MedicalBusiness",
        "WebPage",
        "BreadcrumbList"
    ]);
});
