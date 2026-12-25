import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Fees from "../../../site/components/Fees";
import { INSURANCE } from "../../../site/content";

describe("Fees", () => {
    it("should price each session, with the consultation free", () => {
        render(<Fees />);

        expect(
            screen.getAllByRole("definition").map((definition) => definition.textContent)
        ).toEqual(["Complimentary", "$250", "$200"]);
    });

    it("should list every insurance plan", () => {
        render(<Fees />);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(
            INSURANCE.map(({ name }) => name)
        );
    });

    it("should help people who can't pay in full or are out of network", () => {
        render(<Fees />);

        expect(screen.getByText(/reduced fee/)).toBeInTheDocument();
        expect(screen.getByText(/superbill/)).toBeInTheDocument();
    });
});
