import type { Page } from "@playwright/test";

type Box = { x: number; y: number; width: number; height: number };

/** Where Julie's face is in each photo, as fractions of the photo's size. */
const FACES = {
    hero: { x: 0.65, y: 0.25, width: 0.12, height: 0.27 },
    portrait: { x: 0.43, y: 0.25, width: 0.14, height: 0.16 }
};

/** Finds Julie's face on screen, allowing for how the photo is cropped to fill it. */
export function findFace(page: Page): Promise<Box> {
    return page
        .getByRole("img", { name: /Julie Rosoff/ })
        .evaluate(async (img: HTMLImageElement, faces) => {
            await img.decode();
            const face = img.currentSrc.includes("portrait") ? faces.portrait : faces.hero;
            const box = img.getBoundingClientRect();
            const ratio = img.naturalWidth / img.naturalHeight;
            const width = Math.max(box.width, box.height * ratio);
            const height = width / ratio;
            const [left, top] = getComputedStyle(img).objectPosition.split(" ").map(parseFloat);
            return {
                x: ((box.width - width) * left) / 100 + face.x * width,
                y: ((box.height - height) * top) / 100 + face.y * height,
                width: face.width * width,
                height: face.height * height
            };
        }, FACES);
}

/** The menu shows on tablets and computers, but not on phones, whichever way they're held. */
export function hasMenu(page: Page): boolean {
    const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };
    return width > 700 && height > 500;
}

export function overlaps(a: Box | null, b: Box | null): boolean {
    if (!a || !b) {
        throw Error("Missing Element");
    }
    return (
        a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
    );
}
