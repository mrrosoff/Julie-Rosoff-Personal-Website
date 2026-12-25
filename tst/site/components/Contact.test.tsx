import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Contact from "../../../site/components/Contact";

describe("Contact", () => {
    it.each([
        ["Call 858-330-4149", "tel:+18583304149"],
        ["drjulierosoff@gmail.com", "mailto:drjulierosoff@gmail.com"],
        ["Psychology Today", expect.stringContaining("psychologytoday.com")],
        ["LinkedIn", "https://www.linkedin.com/in/julie-rosoff"]
    ])("should link to %s", (name, href) => {
        render(<Contact />);

        expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    });
});
