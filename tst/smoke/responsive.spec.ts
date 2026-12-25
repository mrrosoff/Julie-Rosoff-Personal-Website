import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const SECTIONS = ["About", "Specialties", "Fees", "Training", "Contact"];

/** Where her face is in each photo, as fractions of its width and height. */
const FACES = {
    hero: { left: 0.65, right: 0.77, top: 0.25, bottom: 0.52 },
    portrait: { left: 0.4, right: 0.59, top: 0.24, bottom: 0.47 }
};

/** Finds her face on screen, following how object-fit and object-position crop the photo. */
function findFace(page: Page) {
    return page
        .getByRole("img", { name: /Julie Rosoff/ })
        .evaluate(async (img: HTMLImageElement, faces) => {
            await img.decode();
            const face = img.currentSrc.includes("portrait") ? faces.portrait : faces.hero;
            const box = img.getBoundingClientRect();
            const ratio = img.naturalWidth / img.naturalHeight;
            const width = Math.max(box.width, box.height * ratio);
            const height = width / ratio;
            const [x, y] = getComputedStyle(img).objectPosition.split(" ").map(parseFloat);
            const left = box.left + ((box.width - width) * x) / 100;
            const top = box.top + ((box.height - height) * y) / 100;
            return {
                left: left + face.left * width,
                right: left + face.right * width,
                top: top + face.top * height,
                bottom: top + face.bottom * height
            };
        }, FACES);
}

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
});

test("fits the width of the screen", async ({ page }) => {
    const cutOff = await page.evaluate(() =>
        [...document.querySelectorAll("header *, main section *, footer *")]
            .filter((element) => {
                const { left, right } = element.getBoundingClientRect();
                return left < 0 || right > document.documentElement.clientWidth;
            })
            .map((element) => element.textContent)
    );

    expect(cutOff).toEqual([]);
});

test("shows her whole face, clear of the opening text", async ({ page }) => {
    const face = await findFace(page);
    const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };

    expect(face.left).toBeGreaterThanOrEqual(0);
    expect(face.right).toBeLessThanOrEqual(width);
    expect(face.bottom).toBeLessThanOrEqual(height);

    const text = await page.locator(".hero > *, .hero a").all();
    expect(text.length).toBeGreaterThan(0);
    for (const element of text) {
        const box = await element.boundingBox();
        if (!box) continue;
        const covers =
            box.x < face.right &&
            box.x + box.width > face.left &&
            box.y < face.bottom &&
            box.y + box.height > face.top;
        expect(covers, await element.innerText()).toBe(false);
    }
});

test("has links big enough to tap", async ({ page }) => {
    const links = await page.locator("header a:visible, .button, .contact-links a").all();
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
        const box = await link.boundingBox();
        expect(box?.height, await link.innerText()).toBeGreaterThanOrEqual(44);
    }
});

for (const name of SECTIONS) {
    test(`shows the ${name} heading below the menu`, async ({ page }) => {
        const menu = page.getByRole("navigation");
        await menu.getByRole("link", { name }).click();
        const heading = page.getByRole("heading", { level: 2, name });
        await expect(heading).toBeInViewport({ ratio: 1 });

        const headingBox = await heading.boundingBox();
        const menuBox = await menu.boundingBox();
        const overlaps =
            headingBox &&
            menuBox &&
            headingBox.y < menuBox.y + menuBox.height &&
            headingBox.x + headingBox.width > menuBox.x;
        expect(overlaps).toBe(false);
    });
}

test("keeps the menu clear of text while scrolling beside it", async ({ page }) => {
    const { menu, column } = await page.evaluate(() => ({
        menu: document.querySelector("header nav")?.getBoundingClientRect().toJSON() as DOMRect,
        column: document.querySelector("#about")?.getBoundingClientRect().toJSON() as DOMRect
    }));
    const { width } = page.viewportSize() ?? { width: 0 };
    const isBar = menu.width >= width - 1;

    expect(isBar || column.right <= menu.left).toBe(true);
});
