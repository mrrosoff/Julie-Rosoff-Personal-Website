import { APPROACH, SPECIALTIES } from "../content";
import Icon from "./Icon";
import Section from "./Section";

const Specialties = () => (
    <Section id="specialties" title="Specialties">
        <ul className="grid panel">
            {SPECIALTIES.map(({ name, icon }) => (
                <li key={name}>
                    <Icon name={icon} />
                    {name}
                </li>
            ))}
        </ul>
        <h3>Approach</h3>
        <p>{APPROACH}</p>
    </Section>
);

export default Specialties;
