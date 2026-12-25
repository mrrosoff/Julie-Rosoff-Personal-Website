/** Every fact on the site lives here. The page, the structured data and llms.txt all read from it. */

export const SITE_URL = "https://julierosoff.com";

export const PRACTICE = {
    name: "Julie Rosoff, Ph.D.",
    tagline: "Your Path to Mental Wellness",
    summary:
        "Licensed clinical psychologist in San Diego, California, with over 30 years of experience. Telehealth therapy for anxiety, depression, trauma, grief, addiction and life transitions.",
    phone: "858-330-4149",
    phoneLink: "tel:+18583304149",
    email: "drjulierosoff@gmail.com",
    psychologyToday:
        "https://www.psychologytoday.com/us/therapists/julie-d-rosoff-rancho-santa-fe-ca/1218038",
    linkedIn: "https://www.linkedin.com/in/julie-rosoff"
};

export const ABOUT = [
    "I'm a dedicated and compassionate clinical psychologist committed to guiding you on a journey toward mental well-being. With over 30 years of experience and a genuine passion for helping individuals navigate life's challenges, I offer a safe and nurturing space for exploring thoughts, feelings, and behaviors. My approach is rooted in empathy and evidence-based therapies, ensuring that you receive the highest level of care tailored to your unique needs.",
    "Whether you're seeking support for anxiety, depression, relationship issues, or personal self-development, I am here to collaborate with you, providing the guidance and tools necessary for positive growth and healing. Raising 3 young children after the sudden loss of my husband enables me to uniquely understand grief, loss and resilience, trauma, single motherhood, and finding fulfillment and joy. In these difficult times, I am here to help!"
];

export const INTERESTS =
    "Gardening, hiking, traveling the world, learning about and enjoying different cultures, cooking and baking, and beach days with my labrador retriever, Link.";

export const SPECIALTIES = [
    "Depression and anxiety",
    "Grief and loss",
    "Post-traumatic stress disorder",
    "Trauma-based processing",
    "Substance abuse and addiction",
    "Relationship issues",
    "Stress management",
    "Developmental transitions throughout the lifespan",
    "Adjustment to college and adulthood",
    "Maximizing achievement and success"
];

export const APPROACH =
    "I take an active and involved approach to therapy, including the use of Cognitive Behavioral Therapy, Internal Family Systems, mindfulness-based stress reduction techniques, and recovery principles including 12-Step programs. Be it through lived experiences or extensive clinical training, I am here to connect and support health and wellbeing.";

export const METHODS = [
    "Cognitive Behavioral Therapy",
    "Internal Family Systems",
    "Mindfulness-based stress reduction",
    "12-Step recovery principles"
];

export const FEES = [
    { name: "Consultation", detail: "15 minutes, to see if we are a good fit", price: 0 },
    { name: "First individual session", detail: "50 minutes", price: 250 },
    { name: "Individual session", detail: "50 minutes", price: 200 }
];

export const PAYMENT = "Venmo, Zelle, or credit card";

export const INSURANCE = [
    "Aetna",
    "Anthem Blue Cross California",
    "Blue Cross Blue Shield of Massachusetts",
    "Blue Shield of California",
    "Carelon Behavioral Health",
    "Cigna",
    "Oscar Health",
    "Oxford",
    "United Healthcare"
];

export const LICENSE = {
    number: "PSY15894",
    issuer: "California Board of Psychology",
    since: 1998
};

export const DEGREES = [
    {
        degree: "Doctor of Philosophy in Clinical Psychology",
        detail: "Emphasis in Child and Family. Approved by the American Psychological Association.",
        school: "California School of Professional Psychology, San Diego",
        year: 1995
    },
    {
        degree: "Master of Arts in Psychology",
        detail: "Approved by the American Psychological Association.",
        school: "California School of Professional Psychology, San Diego",
        year: 1991
    },
    {
        degree: "Bachelor of Arts in Psychology and Political Science",
        detail: undefined,
        school: "University of Southern California",
        year: 1988
    }
];

export const CLINICAL_TRAINING = [
    {
        role: "Postdoctoral internships",
        place: "Changes Chemical Dependency Intensive Outpatient Program, Sharp Mesa Vista Behavioral Health Center, San Diego. Approved by the American Psychological Association."
    },
    { role: "Internship", place: "Alvarado Parkway Institute, La Mesa" },
    {
        role: "Internship",
        place: "Child Sexual Abuse Treatment Center at Child Protective Services, San Diego"
    },
    {
        role: "Practicum",
        place: "Vista San Diego Center, Residential Treatment Center for Adolescents, San Diego"
    }
];

export const AFFILIATIONS = [
    { name: "San Diego Psychological Association", detail: undefined },
    {
        name: "Adopt a Family Foundation, Committee Member",
        detail: "Fundraising and consultation for emotional, mental, and physical therapeutic services for victims of terror in Israel."
    }
];

export const QUESTIONS = [
    {
        question: "Who does Dr. Rosoff work with?",
        answer: "Dr. Rosoff sees preteens, teens, and adults for individual therapy, and specializes in adolescents and young adults."
    },
    {
        question: "Does Dr. Rosoff offer telehealth?",
        answer: "Yes. Sessions are provided by telehealth. Dr. Rosoff is based in San Diego and licensed by the California Board of Psychology."
    },
    {
        question: "How much does therapy cost?",
        answer: `The first individual session is $250 and each session after that is $200. Sessions are 50 minutes. Dr. Rosoff accepts ${PAYMENT}. If cost is a concern, please ask about a reduced fee.`
    },
    {
        question: "Which insurance plans does Dr. Rosoff accept?",
        answer: `Dr. Rosoff accepts ${INSURANCE.slice(0, -1).join(", ")} and ${INSURANCE.at(-1) ?? ""}.`
    },
    {
        question: "What if my insurance is out of network?",
        answer: "Dr. Rosoff can provide a superbill for you to submit to your insurance for reimbursement of out-of-network psychotherapy."
    },
    {
        question: "How do I get started?",
        answer: `Call ${PRACTICE.phone} or email ${PRACTICE.email} to schedule a complimentary 15 minute consultation and find out whether you are a good fit.`
    }
];

export function formatPrice(price: number) {
    return price === 0 ? "Complimentary" : `$${price.toString()}`;
}
