import { QUESTIONS } from "../content";
import Section from "./Section";

const Questions = () => (
    <Section id="questions" title="Common questions">
        {QUESTIONS.map(({ question, answer }) => (
            <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
            </details>
        ))}
    </Section>
);

export default Questions;
