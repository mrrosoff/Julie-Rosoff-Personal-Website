import { expect, test } from "@playwright/test";

import { findFace, hasMenu, overlaps } from "./helpers/layout";

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
});

test("opens on Julie, with her face clear of the text", async ({ page }) => {
    const face = await findFace(page);
    const opening = page.locator("#home").locator("h1, p, a").filter({ visible: true });

    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    for (const text of await opening.all()) {
        expect(overlaps(await text.boundingBox(), face), await text.innerText()).toBe(false);
    }
});

test("lands on every section from the menu, with its heading in the same place", async ({
    page
}) => {
    test.skip(!hasMenu(page), "Phones have no menu");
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
    await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "LinkedIn" })
        .scrollIntoViewIfNeeded();

    await expect(page.getByRole("img", { name: /Julie Rosoff/ })).toBeInViewport({ ratio: 0.9 });
});

test("can call or email from the top and the bottom", async ({ page }) => {
    for (const area of [page.locator("#home"), page.getByRole("contentinfo")]) {
        const call = area.getByRole("link", { name: "Call 858-330-4149" });
        const email = area.getByRole("link", { name: /Email|@/ });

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

test("scrolls down the page to the section chosen from the menu", async ({ page }) => {
    test.skip(!hasMenu(page), "Phones have no menu");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const training = page.getByRole("navigation").getByRole("link", { name: "Training" });
    const top = await page
        .locator("#training")
        .evaluate((section) => section.getBoundingClientRect().top);

    await training.click();

    // Passes through the middle of the page on the way, rather than jumping.
    await page.waitForFunction((end) => scrollY > 0 && scrollY < end - 100, top, {
        polling: "raf"
    });
    await expect(page).toHaveURL("/#training");
    await expect(page.getByRole("heading", { level: 2, name: "Training" })).toBeInViewport();
    await expect(training).toHaveAttribute("aria-current", "true");
});

test("continues into the section when the menu is used from a keyboard", async ({
    page,
    browserName
}) => {
    test.skip(!hasMenu(page), "Phones have no menu");
    test.skip(browserName === "webkit", "Safari only tabs to links when its settings say so");
    await page.getByRole("navigation").getByRole("link", { name: "Contact" }).focus();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/#contact");
    await page.keyboard.press("Tab");

    await expect(
        page.getByRole("contentinfo").getByRole("link", { name: "Call 858-330-4149" })
    ).toBeFocused();
});

test("scrolls down from the arrow, which then stays away", async ({ page }) => {
    test.skip(!hasMenu(page), "Phones have no arrow");
    const arrow = page.getByRole("link", { name: "Scroll down" });

    await arrow.click();
    await expect(page.getByRole("heading", { level: 2, name: "About" })).toBeInViewport();
    await expect(arrow).toBeHidden();

    await page.evaluate(() => {
        window.scrollTo(0, 0);
    });
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(arrow).toBeHidden();
});

test("moves the highlight while scrolling", async ({ page }) => {
    test.skip(!hasMenu(page), "Phones have no menu");
    await page.locator("#fees").evaluate((section) => {
        section.scrollIntoView();
    });

    await expect(page.locator("nav [aria-current]")).toHaveText("Fees");
});

test("leaves the menu out on phones", async ({ page }) => {
    await expect(page.getByRole("navigation")).toBeVisible({ visible: hasMenu(page) });
});
