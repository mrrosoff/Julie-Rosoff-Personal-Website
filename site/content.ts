/** Every fact on the site lives here. The page, the structured data and llms.txt all read from it. */

import type { IconName } from "./components/Icon";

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
    "Gardening, hiking, traveling the world, learning about and enjoying different cultures, cooking and baking, beach days with my labrador retriever, Link.";

export const SPECIALTIES: { name: string; icon: IconName }[] = [
    { name: "Depression and anxiety", icon: "cloud" },
    { name: "Grief and loss", icon: "heart" },
    { name: "Post-traumatic stress disorder", icon: "shield" },
    { name: "Trauma-based processing", icon: "healing" },
    { name: "Substance abuse and addiction", icon: "brokenLink" },
    { name: "Relationship issues", icon: "people" },
    { name: "Stress management", icon: "calm" },
    { name: "Developmental transitions throughout the lifespan", icon: "route" },
    { name: "Adjustment to college and adulthood", icon: "college" },
    { name: "Maximizing achievement and success", icon: "growth" }
];

export const APPROACH =
    "Dr. Rosoff utilizes an active and involved approach to therapy including the use of: Cognitive Behavioral Therapy, Internal Family Systems, mindfulness based stress reduction techniques, and recovery principles including 12-Step programs. Be it through lived experiences or extensive clinical training, I am here to connect and support health and wellbeing.";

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

/** Oxford is a UnitedHealthcare company and uses its logo. */
export const INSURANCE = [
    { name: "Aetna", logo: "aetna" },
    { name: "Anthem Blue Cross California", logo: "anthem" },
    { name: "Blue Shield of California", logo: "blue-shield-california" },
    { name: "Carelon Behavioral Health", logo: "carelon" },
    { name: "Cigna", logo: "cigna" },
    { name: "Oscar Health", logo: "oscar" },
    { name: "Oxford", logo: "united-healthcare" },
    { name: "United Healthcare", logo: "united-healthcare" },
    { name: "Blue Cross Blue Shield of Massachusetts", logo: "blue-cross-massachusetts" }
];

export const LICENSE = {
    number: "PSY15894",
    issuer: "California Board of Psychology",
    since: 1998
};

/** The California School of Professional Psychology is now part of Alliant. */
export const DEGREES = [
    {
        degree: "Doctor of Philosophy in Clinical Psychology",
        detail: "Emphasis in Child and Family. Approved by the American Psychological Association.",
        school: "California School of Professional Psychology, San Diego",
        logo: "alliant",
        year: 1995
    },
    {
        degree: "Master of Arts in Psychology",
        detail: "Approved by the American Psychological Association.",
        school: "California School of Professional Psychology, San Diego",
        logo: "alliant",
        year: 1991
    },
    {
        degree: "Bachelor of Arts in Psychology and Political Science",
        detail: undefined,
        school: "University of Southern California",
        logo: "usc",
        year: 1988
    }
];

export const CLINICAL_TRAINING: { role: string; icon: IconName; place: string }[] = [
    {
        role: "Postdoctoral internships",
        icon: "hospital",
        place: "Changes Chemical Dependency Intensive Outpatient Program, Sharp Mesa Vista Behavioral Health Center, San Diego. Approved by the American Psychological Association."
    },
    { role: "Internship", icon: "institute", place: "Alvarado Parkway Institute, La Mesa" },
    {
        role: "Internship",
        icon: "child",
        place: "Child Sexual Abuse Treatment Center at Child Protective Services, San Diego"
    },
    {
        role: "Practicum",
        icon: "home",
        place: "Vista San Diego Center, Residential Treatment Center for Adolescents, San Diego"
    }
];

export const AFFILIATIONS: { name: string; icon: IconName; detail?: string }[] = [
    { name: "San Diego Psychological Association", icon: "group" },
    {
        name: "Adopt a Family Foundation, Committee Member",
        icon: "heart",
        detail: "Fundraising and consultation for emotional, mental, and physical therapeutic services for victims of terror in Israel."
    }
];

export function formatPrice(price: number) {
    return price === 0 ? "Complimentary" : `$${price.toString()}`;
}
