import { FEES, INSURANCE, PAYMENT, formatPrice } from "../content";
import Section from "./Section";

const Fees = () => (
    <Section id="fees" title="Fees and insurance">
        <dl className="rows">
            {FEES.map(({ name, detail, price }) => (
                <div key={name}>
                    <dt>
                        {name}
                        <span>{detail}</span>
                    </dt>
                    <dd>{formatPrice(price)}</dd>
                </div>
            ))}
        </dl>
        <p>I accept {PAYMENT}. If cost is a concern, please inquire for a reduced fee.</p>
        <h3>Insurance I accept</h3>
        <ul className="insurance">
            {INSURANCE.map((plan) => (
                <li key={plan}>{plan}</li>
            ))}
        </ul>
        <p>
            I can provide a superbill for you to submit to your insurance for reimbursement of
            out-of-network psychotherapy.
        </p>
    </Section>
);

export default Fees;
