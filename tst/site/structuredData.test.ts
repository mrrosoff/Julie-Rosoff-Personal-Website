import { describe, expect, it } from "vitest";

import { structuredData } from "../../site/structuredData";

function find(type: string) {
    return structuredData()["@graph"].find((node) => node["@type"] === type);
}

describe("structuredData", () => {
    it("should tell search engines who Julie is", () => {
        expect(find("Person")).toMatchObject({
            name: "Julie Rosoff",
            jobTitle: "Clinical Psychologist",
            telephone: "+18583304149"
        });
    });

    it("should include the license and every degree as credentials", () => {
        expect(find("Person")).toMatchObject({
            hasCredential: [
                { credentialCategory: "license", identifier: "PSY15894" },
                { name: "Doctor of Philosophy in Clinical Psychology" },
                { name: "Master of Arts in Psychology" },
                { name: "Bachelor of Arts in Psychology and Political Science" }
            ]
        });
    });

    it("should tie the practice to Julie, with its prices", () => {
        expect(find("MedicalBusiness")).toMatchObject({
            founder: { "@id": find("Person")?.["@id"] },
            makesOffer: [{ price: 0 }, { price: 250 }, { price: 200 }]
        });
    });
});
