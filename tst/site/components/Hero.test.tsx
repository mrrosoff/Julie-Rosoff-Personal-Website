import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Hero from "../../../site/components/Hero";

describe("Hero", () => {
    it("should say who Julie is", () => {
        render(<Hero />);

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Julie Rosoff, Ph.D.");
        expect(screen.getByText("Your Path to Mental Wellness")).toBeInTheDocument();
    });

    it("should offer a call and an email", () => {
        render(<Hero />);

        expect(screen.getByRole("link", { name: /Call/ })).toHaveAttribute(
            "href",
            "tel:+18583304149"
        );
        expect(screen.getByRole("link", { name: /email/ })).toHaveAttribute(
            "href",
            "mailto:drjulierosoff@gmail.com"
        );
    });

    it("should link to the profiles people check first", () => {
        render(<Hero />);

        expect(screen.getByRole("link", { name: "Psychology Today" })).toHaveAttribute(
            "href",
            expect.stringContaining("psychologytoday.com")
        );
        expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/julie-rosoff"
        );
    });
});
