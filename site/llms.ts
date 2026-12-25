import {
    ABOUT,
    AFFILIATIONS,
    APPROACH,
    CLINICAL_TRAINING,
    DEGREES,
    FEES,
    INSURANCE,
    LICENSE,
    PAYMENT,
    PRACTICE,
    QUESTIONS,
    SITE_URL,
    SPECIALTIES,
    formatPrice
} from "./content";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

/** The whole site as Markdown, for AI assistants. See https://llmstxt.org. */
export function llmsText() {
    return `# ${PRACTICE.name}

> ${PRACTICE.summary}

${ABOUT.join("\n\n")}

## Specialties

${list(SPECIALTIES)}

## Approach

${APPROACH}

## Fees

${list(FEES.map(({ name, detail, price }) => `${name} (${detail}): ${formatPrice(price)}`))}

Payment: ${PAYMENT}. A reduced fee is available on request if cost is a concern.

## Insurance Accepted

${list(INSURANCE)}

## Credentials

${list([
    `${LICENSE.issuer} License ${LICENSE.number}, first licensed ${LICENSE.since.toString()}`,
    ...DEGREES.map(({ degree, school, year }) => `${degree}, ${school}, ${year.toString()}`),
    ...CLINICAL_TRAINING.map(({ role, place }) => `${role}: ${place}`),
    ...AFFILIATIONS.map(({ name }) => name)
])}

## Common Questions

${QUESTIONS.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}

## Contact

- [Website](${SITE_URL}/)
- [Phone: ${PRACTICE.phone}](${PRACTICE.phoneLink})
- [Email: ${PRACTICE.email}](mailto:${PRACTICE.email})
- [Psychology Today](${PRACTICE.psychologyToday})
- [LinkedIn](${PRACTICE.linkedIn})
`;
}
