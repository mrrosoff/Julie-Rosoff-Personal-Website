import { beforeEach, describe, expect, it, vi } from "vitest";

type Entry = { target: Element | null; isIntersecting: boolean };

let scroll: (entries: Entry[]) => void;
let resize: () => void;
const observe = vi.fn();
const animate = vi.fn();
const scrollIntoView = vi.fn();
const startViewTransition = vi.fn((update: () => void) => {
    update();
});

function mockReducedMotion(matches: boolean) {
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches }))
    );
}

function section(id: string) {
    return document.getElementById(id);
}

function read(id: string) {
    scroll([{ target: section(id), isIntersecting: true }]);
}

function click(text: string, options: MouseEventInit = {}) {
    const target = [...document.querySelectorAll("a")].find((link) => link.textContent === text);
    const event = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        detail: 1,
        ...options
    });
    target?.dispatchEvent(event);
    return event;
}

beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    window.location.hash = "";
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
    Object.assign(document, { startViewTransition });
    Object.assign(Element.prototype, { animate, scrollIntoView });
    mockReducedMotion(false);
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

describe("choosing a section", () => {
    it("should fade to it, without scrolling past the sections between", () => {
        const event = click("Fees");

        expect(event.defaultPrevented).toBe(true);
        expect(startViewTransition).toHaveBeenCalledOnce();
        expect(window.location.hash).toBe("#fees");
        expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "instant" });
        expect(animate.mock.contexts).toEqual([section("fees")]);
    });

    it("should jump straight there for people who prefer less motion", () => {
        mockReducedMotion(true);

        expect(click("Fees").defaultPrevented).toBe(false);
        expect(startViewTransition).not.toHaveBeenCalled();
    });

    it("should leave opening in a new tab to the browser", () => {
        for (const key of ["metaKey", "ctrlKey", "shiftKey"]) {
            expect(click("Fees", { [key]: true }).defaultPrevented).toBe(false);
        }
    });

    it("should let the browser move the focus for keyboards", () => {
        expect(click("Fees", { detail: 0 }).defaultPrevented).toBe(false);
    });

    it("should ignore clicks between links", () => {
        document.querySelector("nav")?.dispatchEvent(new MouseEvent("click"));

        expect(startViewTransition).not.toHaveBeenCalled();
    });
});

describe("a page without a menu", () => {
    it("should fail clearly", async () => {
        vi.resetModules();
        document.body.innerHTML = "";

        await expect(import("../../site/index")).rejects.toThrow("Missing Menu");
    });
});
