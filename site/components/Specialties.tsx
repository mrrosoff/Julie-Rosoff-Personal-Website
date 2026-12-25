import { APPROACH, SPECIALTIES } from "../content";
import Section from "./Section";

const Specialties = () => (
    <Section id="specialties" title="Specialties">
        <ul className="specialties">
            {SPECIALTIES.map((specialty) => (
                <li key={specialty}>{specialty}</li>
            ))}
        </ul>
        <h3>My approach</h3>
        <p>{APPROACH}</p>
    </Section>
);

export default Specialties;
