import { AFFILIATIONS, CLINICAL_TRAINING, DEGREES, LICENSE } from "../content";
import Section from "./Section";

const Training = () => (
    <Section id="training" title="Training">
        <h3>Licensure</h3>
        <p>
            {LICENSE.issuer} License {LICENSE.number}, first licensed {LICENSE.since}
        </p>
        <h3>Education</h3>
        <ul className="records degrees">
            {DEGREES.map(({ degree, detail, school, year }) => (
                <li key={degree}>
                    <div>
                        <strong>{degree}</strong>
                        <span>{school}</span>
                        {detail && <span>{detail}</span>}
                    </div>
                    <time>{year}</time>
                </li>
            ))}
        </ul>
        <h3>Professional training</h3>
        <ul className="records places">
            {CLINICAL_TRAINING.map(({ role, place }) => (
                <li key={place}>
                    <strong>{role}</strong>
                    <span>{place}</span>
                </li>
            ))}
        </ul>
        <h3>Affiliations</h3>
        <ul className="records places">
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
