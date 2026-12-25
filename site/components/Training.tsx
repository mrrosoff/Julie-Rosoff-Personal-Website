import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES, LICENSE } from "../content";
import Icon from "./Icon";
import Logo from "./Logo";
import Row from "./Row";
import Section from "./Section";

const Training = () => (
    <Section id="training" title="Training">
        <h3>Licensure</h3>
        <ul className="rows">
            <Row
                mark={<Icon name="license" />}
                title={`${LICENSE.issuer} License ${LICENSE.number}`}
                details={[`First licensed ${LICENSE.since.toString()}`]}
            />
        </ul>
        <h3>Education</h3>
        <ul className="rows">
            {DEGREES.map(({ degree, school, detail, logo, year }) => (
                <Row
                    key={degree}
                    title={degree}
                    details={[school, detail]}
                    mark={<Logo name={logo} />}
                    year={year}
                />
            ))}
        </ul>
        <h3>Professional Training</h3>
        <ul className="rows">
            {CLINICAL_TRAINING.map(({ role, icon, place }) => (
                <Row key={place} mark={<Icon name={icon} />} title={role} details={[place]} />
            ))}
        </ul>
        <h3>Affiliations</h3>
        <ul className="rows">
            {AFFILIATIONS.map(({ name, icon, detail }) => (
                <Row key={name} mark={<Icon name={icon} />} title={name} details={[detail]} />
            ))}
        </ul>
    </Section>
);

export default Training;
