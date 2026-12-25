import {
    AFFILIATIONS,
    DEGREES,
    FEES,
    LICENSE,
    METHODS,
    PAYMENT,
    PRACTICE,
    QUESTIONS,
    SITE_URL,
    SPECIALTIES
} from "./content";
import type { Topic } from "./topics";

const PERSON = `${SITE_URL}/#person`;
const BUSINESS = `${SITE_URL}/#practice`;
const WEBSITE = `${SITE_URL}/#website`;
const PHOTO = `${SITE_URL}/images/julie-rosoff.jpg`;

const ADDRESS = {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US"
};

/** The schema.org graph search engines and AI assistants read to identify Julie and the practice. */
export function structuredData(topic?: Topic) {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": WEBSITE,
                url: `${SITE_URL}/`,
                name: PRACTICE.name,
                inLanguage: "en-US",
                publisher: { "@id": PERSON }
            },
            {
                "@type": "Person",
                "@id": PERSON,
                name: "Julie Rosoff",
                alternateName: ["Dr. Julie Rosoff", "Julie D. Rosoff"],
                honorificPrefix: "Dr.",
                honorificSuffix: "Ph.D.",
                jobTitle: "Clinical Psychologist",
                description: PRACTICE.summary,
                url: `${SITE_URL}/`,
                image: PHOTO,
                telephone: PRACTICE.phoneLink.replace("tel:", ""),
                email: PRACTICE.email,
                address: ADDRESS,
                worksFor: { "@id": BUSINESS },
                knowsAbout: [...SPECIALTIES, ...METHODS],
                alumniOf: [...new Set(DEGREES.map(({ school }) => school))].map((name) => ({
                    "@type": "CollegeOrUniversity",
                    name
                })),
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        credentialCategory: "license",
                        name: "Licensed Psychologist",
                        identifier: LICENSE.number,
                        recognizedBy: { "@type": "Organization", name: LICENSE.issuer }
                    },
                    ...DEGREES.map(({ degree, school }) => ({
                        "@type": "EducationalOccupationalCredential",
                        credentialCategory: "degree",
                        name: degree,
                        recognizedBy: { "@type": "CollegeOrUniversity", name: school }
                    }))
                ],
                memberOf: { "@type": "Organization", name: AFFILIATIONS[0].name },
                sameAs: [PRACTICE.psychologyToday, PRACTICE.linkedIn]
            },
            {
                "@type": "MedicalBusiness",
                "@id": BUSINESS,
                name: PRACTICE.name,
                description: PRACTICE.summary,
                url: `${SITE_URL}/`,
                image: PHOTO,
                telephone: PRACTICE.phoneLink.replace("tel:", ""),
                email: PRACTICE.email,
                address: ADDRESS,
                areaServed: { "@type": "State", name: "California" },
                founder: { "@id": PERSON },
                paymentAccepted: PAYMENT,
                currenciesAccepted: "USD",
                priceRange: "$200-$250",
                makesOffer: FEES.map(({ name, detail, price }) => ({
                    "@type": "Offer",
                    price,
                    priceCurrency: "USD",
                    itemOffered: { "@type": "Service", name, description: detail }
                }))
            },
            ...(topic ? topicPage(topic) : [questionsPage()])
        ]
    };
}

function questionsPage() {
    return {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        isPartOf: { "@id": WEBSITE },
        mainEntity: QUESTIONS.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
        }))
    };
}

function topicPage({ path, title, heading, description }: Topic) {
    const url = `${SITE_URL}${path}`;
    return [
        {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: title,
            description,
            inLanguage: "en-US",
            isPartOf: { "@id": WEBSITE },
            about: { "@type": "Thing", name: heading },
            author: { "@id": PERSON }
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: PRACTICE.name, item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: heading, item: url }
            ]
        }
    ];
}
