import { PRACTICE } from "../content";

const Contact = () => (
    <footer className="section" id="contact">
        <h2>Contact me</h2>
        <p>
            Reach out via phone or email with any questions and to schedule your complimentary 15
            minute consultation to determine if we are a good fit. I look forward to connecting with
            you soon!
        </p>
        <div className="actions">
            <a className="button" href={PRACTICE.phoneLink}>
                Call {PRACTICE.phone}
            </a>
            <a className="button button-quiet" href={`mailto:${PRACTICE.email}`}>
                {PRACTICE.email}
            </a>
        </div>
        <p className="contact-links">
            <a href={PRACTICE.psychologyToday}>Psychology Today</a>
            <a href={PRACTICE.linkedIn}>LinkedIn</a>
        </p>
    </footer>
);

export default Contact;
