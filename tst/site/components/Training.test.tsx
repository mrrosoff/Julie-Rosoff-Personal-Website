import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Training from "../../../site/components/Training";
import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES } from "../../../site/content";

describe("Training", () => {
    it("should show the license", () => {
        render(<Training />);

        expect(screen.getByText(/License PSY15894, first licensed 1998/)).toBeInTheDocument();
    });

    it("should show each degree with its school and year", () => {
        render(<Training />);

        for (const { degree, school, year } of DEGREES) {
            const row = screen.getByText(degree).closest("li");
            expect(row).toHaveTextContent(school);
            expect(row).toHaveTextContent(year.toString());
        }
    });

    it("should show all clinical training and affiliations", () => {
        render(<Training />);

        expect(screen.getAllByRole("listitem")).toHaveLength(
            DEGREES.length + CLINICAL_TRAINING.length + AFFILIATIONS.length
        );
    });
});
