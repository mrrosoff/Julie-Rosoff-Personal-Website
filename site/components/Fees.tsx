import { FEES, INSURANCE, PAYMENT, formatPrice } from "../content";
import Logo from "./Logo";
import Section from "./Section";

const Fees = () => (
    <Section id="fees" title="Fees and Insurance">
        <dl className="prices">
            {FEES.map(({ name, detail, price }) => (
                <div key={name} className="panel">
                    <dt>
                        {name}
                        <span>{detail}</span>
                    </dt>
                    <dd>{formatPrice(price)}</dd>
                </div>
            ))}
        </dl>
        <p>I accept {PAYMENT}. If cost is a concern, please inquire for a reduced fee.</p>
        <h3>Insurance I Accept</h3>
        <ul className="grid">
            {INSURANCE.map(({ name, logo }) => (
                <li key={name}>
                    <Logo name={logo} />
                    {name}
                </li>
            ))}
        </ul>
        <p>
            I can provide a superbill for you to submit to your insurance for reimbursement of
            out-of-network psychotherapy.
        </p>
    </Section>
);

export default Fees;
