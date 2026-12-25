import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import About from "../../../site/components/About";

describe("About", () => {
    it("should tell Julie's story and interests", () => {
        render(<About />);

        expect(screen.getByText(/dedicated and compassionate/)).toBeInTheDocument();
        expect(screen.getByText(/labrador retriever, Link/)).toBeInTheDocument();
    });
});
