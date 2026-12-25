import { ABOUT, INTERESTS } from "../content";
import Section from "./Section";

const About = () => (
    <Section id="about" title="About">
        {ABOUT.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
        ))}
        <h3>Interests</h3>
        <p>{INTERESTS}</p>
    </Section>
);

export default About;
