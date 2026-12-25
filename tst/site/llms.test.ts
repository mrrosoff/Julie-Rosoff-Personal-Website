import { describe, expect, it } from "vitest";

import { INSURANCE, SPECIALTIES } from "../../site/content";
import { llmsText } from "../../site/llms";

describe("llmsText", () => {
    it("should answer what someone looking for a therapist would ask", () => {
        const text = llmsText();

        expect(text).toContain("- Individual session (50 minutes): $200");
        expect(text).toContain("License PSY15894");
        expect(text).toContain("tel:+18583304149");
        for (const item of [...SPECIALTIES, ...INSURANCE.map(({ name }) => name)]) {
            expect(text).toContain(`- ${item}`);
        }
    });
});
