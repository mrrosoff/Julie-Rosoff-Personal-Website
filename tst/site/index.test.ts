import { beforeEach, describe, expect, it, vi } from "vitest";

type Entry = { target: Element | null; isIntersecting: boolean };

let scroll: (entries: Entry[]) => void;
let resize: () => void;
const observe = vi.fn();

function section(id: string) {
    return document.getElementById(id);
}

function read(id: string) {
    scroll([{ target: section(id), isIntersecting: true }]);
}

beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    document.body.innerHTML = `
        <nav><a href="#about">About</a><a href="#fees">Fees</a></nav>
        <main><section id="about"></section><section id="fees"></section></main>
        <footer id="contact"></footer>`;
    vi.stubGlobal(
        "IntersectionObserver",
        class {
            observe = observe;
            constructor(callback: typeof scroll) {
                scroll = callback;
            }
        }
    );
    vi.stubGlobal(
        "ResizeObserver",
        class {
            observe = vi.fn();
            constructor(callback: typeof resize) {
                resize = callback;
            }
        }
    );
    vi.stubGlobal("requestAnimationFrame", (callback: () => void) => {
        callback();
    });
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(80);
    await import("../../site/index");
});

describe("reading a section", () => {
    it("should watch every section", () => {
        expect(observe.mock.calls.map(([element]) => (element as Element).id)).toEqual([
            "about",
            "fees",
            "contact"
        ]);
    });

    it("should mark only the section being read", () => {
        read("about");
        scroll([
            { target: section("about"), isIntersecting: false },
            { target: section("fees"), isIntersecting: true }
        ]);

        const current = [...document.querySelectorAll("[aria-current]")];
        expect(current.map((link) => link.textContent)).toEqual(["Fees"]);
    });

    it("should show the highlight, sized to the link", () => {
        read("about");
        resize();

        const nav = document.querySelector("nav");
        expect(nav).toHaveAttribute("data-ready");
        expect(nav?.style.getPropertyValue("--width")).toBe("80px");
    });

    it("should hide the highlight for a section that isn't in the menu", () => {
        read("contact");
        scroll([{ target: section("contact"), isIntersecting: false }]);

        expect(document.querySelector("nav")).not.toHaveAttribute("data-ready");
    });
});

describe("the scroll arrow", () => {
    function scrollTo(y: number) {
        vi.stubGlobal("scrollY", y);
        window.dispatchEvent(new Event("scroll"));
    }

    it("should survive a nudge, then go away for good after a real scroll", () => {
        const page = document.documentElement;

        scrollTo(window.innerHeight * 0.1);
        expect(page).not.toHaveAttribute("data-scrolled");

        scrollTo(window.innerHeight * 0.5);
        expect(page).toHaveAttribute("data-scrolled");

        scrollTo(0);
        expect(page).toHaveAttribute("data-scrolled");
    });
});

describe("a page without a menu", () => {
    it("should fail clearly", async () => {
        vi.resetModules();
        document.body.innerHTML = "";

        await expect(import("../../site/index")).rejects.toThrow("Missing Menu");
    });
});
