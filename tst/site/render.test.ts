import { expect, test } from "vitest";

import { FEES, INSURANCE, LICENSE, PRACTICE, SPECIALTIES } from "../../site/content";
import { render } from "../../site/render";

const { body, jsonLd, llms } = render();

test.each([PRACTICE.phone, PRACTICE.email, LICENSE.number, ...SPECIALTIES, ...INSURANCE])(
    "puts %s in both the HTML and llms.txt",
    (fact) => {
        expect(body).toContain(fact);
        expect(llms).toContain(fact);
    }
);

test("describes the person and practice as structured data", () => {
    const { "@graph": graph } = JSON.parse(jsonLd) as { "@graph": Record<string, unknown>[] };

    expect(graph.map((node) => node["@type"])).toEqual(["WebSite", "Person", "MedicalBusiness"]);
    expect(graph[2].makesOffer).toHaveLength(FEES.length);
});

test("keeps the structured data from closing its own script tag", () => {
    expect(jsonLd).not.toContain("<");
});
