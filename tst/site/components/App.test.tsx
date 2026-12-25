import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "../../../site/components/App";

describe("App", () => {
    it("should introduce Julie, then show every section in order", () => {
        render(<App />);

        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
        expect(
            screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)
        ).toEqual(["About", "Specialties", "Fees and Insurance", "Training", "Contact Me"]);
    });

    it("should have a section for every link in the menu", () => {
        const { container } = render(<App />);
        const links = within(screen.getByRole("navigation")).getAllByRole("link");

        const missing = links
            .map((link) => link.getAttribute("href") ?? "")
            .filter((href) => !container.querySelector(href));

        expect(missing).toEqual([]);
    });

    it("should let keyboard users skip the menu", () => {
        render(<App />);

        expect(screen.getByRole("link", { name: "Skip to Content" })).toHaveAttribute(
            "href",
            `#${screen.getByRole("main").id}`
        );
    });
});
