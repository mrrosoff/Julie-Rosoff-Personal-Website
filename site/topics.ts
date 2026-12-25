import { PRACTICE } from "./content";

/** Pages for the specialties people search for by name. Each says only what Julie has published. */
export const TOPICS = [
    {
        path: "/grief-therapy",
        link: "Grief and loss",
        heading: "Grief and loss",
        title: `Online Grief Therapy in San Diego | ${PRACTICE.name}`,
        description:
            "Telehealth grief therapy with Dr. Julie Rosoff, a San Diego psychologist with over 30 years of experience who raised three children after losing her husband.",
        paragraphs: [
            "I raised 3 young children after the sudden loss of my husband. That experience enables me to uniquely understand grief, loss and resilience, trauma, single motherhood, and finding fulfillment and joy.",
            "I bring it together with over 30 years of experience as a clinical psychologist. I offer a safe and nurturing space for exploring thoughts, feelings, and behaviors, with care tailored to your unique needs.",
            "My approach is active and involved. Depending on what you need, we may draw on Cognitive Behavioral Therapy, Internal Family Systems, and mindfulness-based stress reduction techniques."
        ]
    },
    {
        path: "/teen-and-young-adult-therapy",
        link: "Teens and young adults",
        heading: "Teens and young adults",
        title: `Teen and Young Adult Therapy, San Diego | ${PRACTICE.name}`,
        description:
            "Telehealth therapy for teens and young adults in San Diego with Dr. Julie Rosoff. Support with college, the move to adulthood, anxiety, depression and substance use.",
        paragraphs: [
            "I specialize in working with adolescents and young adults through the developmental transitions to college and adulthood. I also support them with depression, anxiety, trauma, relationship issues, stress, and substance abuse.",
            "I developed, facilitated, and directed an adolescent dual-diagnosis and substance abuse treatment program in the San Diego area. Earlier, I trained at Vista San Diego Center, a residential treatment center for adolescents.",
            "My doctorate is in Clinical Psychology with an emphasis in Child and Family. I see preteens, teens, and adults."
        ]
    },
    {
        path: "/addiction-therapy",
        link: "Substance abuse and addiction",
        heading: "Substance abuse and addiction",
        title: `Online Addiction Therapy in San Diego | ${PRACTICE.name}`,
        description:
            "Telehealth therapy for substance abuse and addiction with Dr. Julie Rosoff, a San Diego psychologist who directed an adolescent dual-diagnosis treatment program.",
        paragraphs: [
            "I have worked with substance abuse and addiction at every level of care, including inpatient, day hospital, intensive outpatient, and individual therapy.",
            "I developed, facilitated, and directed an adolescent dual-diagnosis and substance abuse treatment program in the San Diego area. My postdoctoral training included the Changes Chemical Dependency Intensive Outpatient Program at Sharp Mesa Vista Behavioral Health Center.",
            "In individual therapy I use recovery principles, including 12-Step programs, along with Cognitive Behavioral Therapy, Internal Family Systems, and mindfulness-based stress reduction techniques. I also work with depression, anxiety, and trauma."
        ]
    }
];

export type Topic = (typeof TOPICS)[number];

export const HOME = {
    path: "/",
    title: `${PRACTICE.name} | Clinical Psychologist in San Diego, CA`,
    description:
        "San Diego clinical psychologist with over 30 years of experience. Telehealth therapy for anxiety, depression, trauma, grief and addiction. Free consultation."
};

export const PATHS = [HOME.path, ...TOPICS.map(({ path }) => path)];
