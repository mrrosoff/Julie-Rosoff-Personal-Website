import { PRACTICE } from "../content";

const Hero = () => (
    <section className="hero" id="home">
        <div className="hero-text">
            <h1>{PRACTICE.name}</h1>
            <p className="hero-tagline">{PRACTICE.tagline}</p>
            <p>
                Clinical psychologist in San Diego, offering telehealth therapy with over 30 years
                of experience.
            </p>
            <div className="actions">
                <a className="button" href={PRACTICE.phoneLink}>
                    Call {PRACTICE.phone}
                </a>
                <a className="button button-quiet" href={`mailto:${PRACTICE.email}`}>
                    Send an email
                </a>
            </div>
        </div>
    </section>
);

export default Hero;
