import { expect, test } from "@playwright/test";

import { findFace, overlaps } from "./helpers/layout";

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
});

test("opens on Julie, with her face clear of the text", async ({ page }) => {
    const face = await findFace(page);
    const opening = page.locator("#home").locator("h1, p, a");

    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    for (const text of await opening.all()) {
        expect(overlaps(await text.boundingBox(), face), await text.innerText()).toBe(false);
    }
});

test("lands on every section from the menu, with its heading in the same place", async ({
    page
}) => {
    const menu = page.getByRole("navigation");
    const landings: number[] = [];

    for (const name of ["About", "Specialties", "Fees", "Training", "Contact"]) {
        await page.evaluate(() => {
            window.scrollTo(0, 0);
        });
        await menu.getByRole("link", { name }).click();

        const heading = page.getByRole("heading", { level: 2, name });
        await expect(heading).toBeInViewport({ ratio: 1 });
        const box = await heading.boundingBox();
        expect(overlaps(box, await menu.boundingBox())).toBe(false);
        landings.push(box?.y ?? 0);
    }

    expect(Math.max(...landings) - Math.min(...landings)).toBeLessThan(3);
});

test("keeps Julie's photo behind the page to the end", async ({ page }) => {
    await page.getByRole("link", { name: "LinkedIn" }).scrollIntoViewIfNeeded();

    await expect(page.getByRole("img", { name: /Julie Rosoff/ })).toBeInViewport({ ratio: 0.9 });
});

test("can call or email from the top and the bottom", async ({ page }) => {
    for (const area of [page.locator("#home"), page.getByRole("contentinfo")]) {
        const call = area.getByRole("link", { name: "Call 858-330-4149" });
        const email = area.getByRole("link", { name: /email|@/ });

        await call.click({ trial: true });
        await expect(call).toHaveAttribute("href", "tel:+18583304149");
        await email.click({ trial: true });
        await expect(email).toHaveAttribute("href", "mailto:drjulierosoff@gmail.com");
    }
});

test("fits everything on the screen", async ({ page }) => {
    const cutOff = await page.evaluate(() =>
        [...document.querySelectorAll("nav a, section *, footer *")]
            .filter((element) => element.getBoundingClientRect().right > window.innerWidth)
            .map((element) => element.textContent)
    );

    expect(cutOff).toEqual([]);
});

test("marks the section being read in the menu", async ({ page }) => {
    await page.getByRole("heading", { name: "Training", exact: true }).evaluate((heading) => {
        heading.scrollIntoView();
    });

    await expect(page.locator("nav [aria-current]")).toHaveText("Training");
});
