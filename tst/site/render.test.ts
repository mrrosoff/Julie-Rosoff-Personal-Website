import { describe, expect, it, vi } from "vitest";

import { render } from "../../site/render";
import { structuredData } from "../../site/structuredData";

vi.mock("../../site/structuredData", () => ({
    structuredData: vi.fn(() => ({ name: "Julie" }))
}));

describe("render", () => {
    it("should render the page, structured data and llms.txt", () => {
        const { body, jsonLd, llms } = render();

        expect(body).toContain("<h1>Julie Rosoff, Ph.D.</h1>");
        expect(JSON.parse(jsonLd)).toEqual({ name: "Julie" });
        expect(llms).toMatch(/^# Julie Rosoff, Ph.D./);
    });

    it("should keep text from closing the structured data's script tag", () => {
        vi.mocked(structuredData).mockReturnValueOnce({
            name: "</script>"
        } as unknown as ReturnType<typeof structuredData>);

        expect(render().jsonLd).not.toContain("</script>");
    });
});
