import { APPROACH, SPECIALTIES } from "../content";
import { TOPICS } from "../topics";
import Section from "./Section";

const Specialties = () => (
    <Section id="specialties" title="Specialties">
        <ul className="specialties">
            {SPECIALTIES.map((specialty) => (
                <li key={specialty}>{specialty}</li>
            ))}
        </ul>
        <h3>Read more about my work with</h3>
        <ul className="related">
            {TOPICS.map(({ path, link }) => (
                <li key={path}>
                    <a href={path}>{link}</a>
                </li>
            ))}
        </ul>
        <h3>My approach</h3>
        <p>{APPROACH}</p>
    </Section>
);

export default Specialties;
