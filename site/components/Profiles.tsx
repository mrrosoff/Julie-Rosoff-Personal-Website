import { PRACTICE } from "../content";
import Icon from "./Icon";

/** The profiles people check before getting in touch. */
const Profiles = ({ className }: { className: string }) => (
    <>
        <a className={className} href={PRACTICE.psychologyToday} target="_blank" rel="me noopener">
            <Icon name="psychologyToday" />
            Psychology Today
        </a>
        <a className={className} href={PRACTICE.linkedIn} target="_blank" rel="me noopener">
            <Icon name="linkedIn" />
            LinkedIn
        </a>
    </>
);

export default Profiles;
