import { FEES, PAYMENT, formatPrice } from "../content";
import { TOPICS } from "../topics";
import type { Topic } from "../topics";

const TopicPage = ({ topic }: { topic: Topic }) => (
    <article className="section topic">
        <h1>{topic.heading}</h1>
        {topic.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>Sessions and fees</h2>
        <p>
            Sessions are 50 minutes, by telehealth. The first is {formatPrice(FEES[1].price)} and
            each one after that is {formatPrice(FEES[2].price)}. I accept {PAYMENT}, and{" "}
            <a href="/#fees">several insurance plans</a>. If cost is a concern, please inquire for a
            reduced fee.
        </p>
        <h2>More about my work</h2>
        <ul className="related">
            {TOPICS.filter(({ path }) => path !== topic.path).map(({ path, link }) => (
                <li key={path}>
                    <a href={path}>{link}</a>
                </li>
            ))}
            <li>
                <a href="/#training">Training and license</a>
            </li>
        </ul>
    </article>
);

export default TopicPage;
