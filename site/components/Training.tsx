import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES, LICENSE } from "../content";
import Section from "./Section";

const Training = () => (
    <Section id="training" title="Training">
        <h3>Licensure</h3>
        <p>
            {LICENSE.issuer} License {LICENSE.number}, first licensed {LICENSE.since}
        </p>
        <h3>Education</h3>
        <ul className="records">
            {DEGREES.map(({ degree, detail, school, year }) => (
                <li key={degree}>
                    <strong>{degree}</strong>
                    <span>
                        {school}, {year}
                    </span>
                    {detail && <span>{detail}</span>}
                </li>
            ))}
        </ul>
        <h3>Professional training</h3>
        <ul className="records">
            {CLINICAL_TRAINING.map(({ role, place }) => (
                <li key={place}>
                    <strong>{role}</strong>
                    <span>{place}</span>
                </li>
            ))}
        </ul>
        <h3>Affiliations</h3>
        <ul className="records">
            {AFFILIATIONS.map(({ name, detail }) => (
                <li key={name}>
                    <strong>{name}</strong>
                    {detail && <span>{detail}</span>}
                </li>
            ))}
        </ul>
    </Section>
);

export default Training;
