import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Specialties from "../../../site/components/Specialties";
import { SPECIALTIES } from "../../../site/content";

describe("Specialties", () => {
    it("should list every specialty", () => {
        render(<Specialties />);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(
            SPECIALTIES.map(({ name }) => name)
        );
    });

    it("should explain Julie's approach", () => {
        render(<Specialties />);

        expect(screen.getByText(/active and involved approach/)).toBeInTheDocument();
    });
});
