import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Backdrop from "../../../site/components/Backdrop";

describe("Backdrop", () => {
    it("should describe the photo of Julie", () => {
        render(<Backdrop />);

        expect(screen.getByRole("img", { name: /Dr. Julie Rosoff/ })).toBeInTheDocument();
    });

    it("should switch to the portrait on upright or narrow screens", () => {
        const { container } = render(<Backdrop />);
        const source = container.querySelector("source");

        expect(source).toHaveAttribute("media", "(max-aspect-ratio: 1/1), (max-width: 560px)");
        expect(source?.srcset).toContain("portrait");
    });
});
