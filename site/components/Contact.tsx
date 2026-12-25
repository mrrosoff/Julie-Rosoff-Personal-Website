import { PRACTICE } from "../content";
import Icon from "./Icon";

const Contact = () => (
    <footer className="section" id="contact">
        <h2>Contact Me</h2>
        <p>
            Reach out via phone or email with any questions and to schedule your complimentary 15
            minute consultation to determine if we are a good fit. I look forward to connecting with
            you soon!
        </p>
        <div className="links panel">
            <a href={PRACTICE.phoneLink}>
                <Icon name="phone" />
                Call {PRACTICE.phone}
            </a>
            <a href={`mailto:${PRACTICE.email}`}>
                <Icon name="email" />
                {PRACTICE.email}
            </a>
        </div>
        <div className="actions">
            <a className="button" href={PRACTICE.psychologyToday} target="_blank" rel="me noopener">
                <Icon name="psychologyToday" />
                Psychology Today
            </a>
            <a className="button" href={PRACTICE.linkedIn} target="_blank" rel="me noopener">
                <Icon name="linkedIn" />
                LinkedIn
            </a>
        </div>
    </footer>
);

export default Contact;
