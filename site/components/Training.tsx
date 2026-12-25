import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES, LICENSE } from "../content";
import Row from "./Row";
import Section from "./Section";

const Training = () => (
    <Section id="training" title="Training">
        <h3>Licensure</h3>
        <p>
            {LICENSE.issuer} License {LICENSE.number}, first licensed {LICENSE.since}
        </p>
        <h3>Education</h3>
        <ul className="rows panel">
            {DEGREES.map(({ degree, school, detail, logo, year }) => (
                <Row
                    key={degree}
                    title={degree}
                    details={[school, detail]}
                    logo={logo}
                    year={year}
                />
            ))}
        </ul>
        <h3>Professional Training</h3>
        <ul className="rows panel">
            {CLINICAL_TRAINING.map(({ role, place }) => (
                <Row key={place} title={role} details={[place]} />
            ))}
        </ul>
        <h3>Affiliations</h3>
        <ul className="rows panel">
            {AFFILIATIONS.map(({ name, detail }) => (
                <Row key={name} title={name} details={[detail]} />
            ))}
        </ul>
    </Section>
);

export default Training;
