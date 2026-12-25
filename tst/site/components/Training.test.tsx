import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Training from "../../../site/components/Training";
import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES } from "../../../site/content";

describe("Training", () => {
    it("should show the license", () => {
        render(<Training />);

        const row = screen.getByText(/License PSY15894/).closest("li");
        expect(row).toHaveTextContent("First licensed 1998");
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

        for (const text of [
            ...CLINICAL_TRAINING.map(({ place }) => place),
            ...AFFILIATIONS.map(({ name }) => name)
        ]) {
            expect(screen.getByText(text)).toBeInTheDocument();
        }
    });
});
