import { beforeEach, describe, expect, it, vi } from "vitest";

type Entry = { target: Element | null; isIntersecting: boolean };

let scroll: (entries: Entry[]) => void;
const observe = vi.fn();

beforeEach(async () => {
    vi.resetModules();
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
    await import("../../site/index");
});

function section(id: string) {
    return document.getElementById(id);
}

describe("index", () => {
    it("should watch every section", () => {
        expect(observe.mock.calls.map(([element]) => (element as Element).id)).toEqual([
            "about",
            "fees",
            "contact"
        ]);
    });

    it("should mark the section being read, and only that one", () => {
        scroll([{ target: section("about"), isIntersecting: true }]);
        scroll([
            { target: section("about"), isIntersecting: false },
            { target: section("fees"), isIntersecting: true }
        ]);

        const current = [...document.querySelectorAll("[aria-current]")];
        expect(current.map((link) => link.textContent)).toEqual(["Fees"]);
    });

    it("should cope with a section that isn't in the menu", () => {
        expect(() => {
            scroll([
                { target: section("contact"), isIntersecting: true },
                { target: section("contact"), isIntersecting: false }
            ]);
        }).not.toThrow();
    });
});
