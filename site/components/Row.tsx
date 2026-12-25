import Logo from "./Logo";

type RowProps = { title: string; details: (string | undefined)[]; logo?: string; year?: number };

const Row = ({ title, details, logo, year }: RowProps) => (
    <li>
        {logo && <Logo name={logo} />}
        <div>
            <strong>{title}</strong>
            {details.map((detail) => detail && <span key={detail}>{detail}</span>)}
        </div>
        {year && <time>{year}</time>}
    </li>
);

export default Row;
