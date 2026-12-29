import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Contact from "../../../site/components/Contact";

describe("Contact", () => {
    it.each([
        ["Call 858-330-4149", "tel:+18583304149"],
        ["drjulierosoff@gmail.com", "mailto:drjulierosoff@gmail.com"],
        ["LinkedIn", "https://www.linkedin.com/in/julie-rosoff"]
    ])("should link to %s", (name, href) => {
        render(<Contact />);

        expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    });

    it("should keep the verified seal next to the script that draws it", () => {
        render(<Contact />);

        const seal = screen.getByRole("link", { name: "Verified by Psychology Today" });
        expect(seal.nextElementSibling).toHaveAttribute(
            "src",
            "https://member.psychologytoday.com/verified-seal.js"
        );
    });
});
