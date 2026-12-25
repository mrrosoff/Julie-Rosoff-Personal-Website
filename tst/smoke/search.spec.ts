import { expect, test } from "@playwright/test";

test("gives crawlers the whole page without running JavaScript", async ({ request }) => {
    const html = await (await request.get("/")).text();

    expect(html).toContain("<h1>Julie Rosoff, Ph.D.</h1>");
    expect(html).toContain("Anthem Blue Cross California");
    expect(html).toContain('"@type":"MedicalBusiness"');
});

test("offers search engines a single page", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const llms = await request.get("/llms.txt");
    const home = await request.get("/?ref=somewhere");
    const missing = await request.get("/nonsense");

    expect(sitemap.match(/<loc>.*<\/loc>/g)).toEqual(["<loc>https://julierosoff.com/</loc>"]);
    expect(home.headers().link).toContain('<https://julierosoff.com/>; rel="canonical"');
    expect(home.headers()["x-robots-tag"]).toBeUndefined();
    expect(llms.headers()["x-robots-tag"]).toBe("noindex");
    expect(missing.status()).toBe(404);
});

test("welcomes search engines and AI search, but not AI training", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    const llms = await (await request.get("/llms.txt")).text();

    const [search, training] = robots.split("Allow: /\n");
    expect(search).toContain("User-agent: *");
    expect(search).toContain("User-agent: OAI-SearchBot");
    expect(training).toMatch(/User-agent: GPTBot[^]*\nDisallow: \/\n/);
    expect(robots).toContain("Sitemap: https://julierosoff.com/sitemap.xml");
    expect(llms).toContain("# Julie Rosoff, Ph.D.");
    expect(llms).toContain("cite or link");
});

test("shows a photo when the link is shared", async ({ page, request }) => {
    await page.goto("/");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const response = await request.get(new URL(image ?? "").pathname);

    expect(response.headers()["content-type"]).toBe("image/jpeg");
});

test("has an icon for tabs and home screens", async ({ page, request }) => {
    await page.goto("/");

    for (const rel of ["icon", "apple-touch-icon"]) {
        const href = await page.locator(`link[rel="${rel}"]`).getAttribute("href");
        const image = await request.get(href ?? "");
        expect(image.headers()["content-type"]).toBe("image/png");
    }
});

test("sends security headers", async ({ request }) => {
    const headers = (await request.get("/")).headers();

    expect(headers["strict-transport-security"]).toBe("max-age=31536000");
    expect(headers["x-frame-options"]).toBe("DENY");
});
