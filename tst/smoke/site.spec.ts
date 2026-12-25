import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("shows the page without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Julie Rosoff, Ph.D.");
    await expect(page.getByRole("heading", { name: "Specialties" })).toBeVisible();
    await context.close();
});

test("goes to a section from the navigation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation").getByRole("link", { name: "Fees" }).click();

    await expect(page.getByRole("heading", { name: "Fees and insurance" })).toBeInViewport();
});

test("loads a full quality photo", async ({ page }) => {
    await page.goto("/");
    const photo = page.getByRole("img", { name: /Julie Rosoff/ });

    // naturalWidth is scaled by srcset density, so measure the file itself.
    const width = await photo.evaluate(async (img: HTMLImageElement) => {
        const file = new Image();
        file.src = img.currentSrc;
        await file.decode();
        return file.naturalWidth;
    });
    expect(width).toBeGreaterThanOrEqual(1491);
});

test("opens a question", async ({ page }) => {
    await page.goto("/");
    await page.getByText("How much does therapy cost?").click();

    await expect(page.getByText(/The first individual session is \$250/)).toBeVisible();
});

test("never scrolls sideways", async ({ page }) => {
    await page.goto("/");

    expect(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    ).toBeLessThanOrEqual(0);
});

for (const path of ["/", "/grief-therapy"]) {
    test(`is accessible at ${path}`, async ({ page }) => {
        await page.goto(path);

        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
}

test("goes from a specialty to its page and back to the fees", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Teens and young adults" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Teens and young adults");

    await page.getByRole("navigation").getByRole("link", { name: "Fees" }).click();
    await expect(page).toHaveURL("/#fees");
});

test("keeps the photo behind the whole page", async ({ page }) => {
    await page.goto("/#contact");

    await expect(page.getByRole("heading", { name: "Contact me" })).toBeInViewport();
    await expect(page.getByRole("img", { name: /Julie Rosoff/ })).toBeInViewport({ ratio: 0.5 });
});

test("serves the files crawlers ask for", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    const sitemap = await request.get("/sitemap.xml");
    const llms = await request.get("/llms.txt");

    expect(await robots.text()).toContain("Sitemap: https://julierosoff.com/sitemap.xml");
    expect(await sitemap.text()).toContain("<loc>https://julierosoff.com/</loc>");
    expect(await llms.text()).toContain("# Julie Rosoff, Ph.D.");
    expect((await request.get("/images/preview.jpg")).headers()["content-type"]).toBe("image/jpeg");
});

test("sends a real 404 for unknown pages", async ({ request }) => {
    expect((await request.get("/nonsense")).status()).toBe(404);
});

test("sends the security headers", async ({ request }) => {
    expect((await request.get("/")).headers()["x-frame-options"]).toBe("DENY");
});
