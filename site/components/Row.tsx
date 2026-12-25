type RowProps = { title: string; details: (string | undefined)[]; year?: number };

const Row = ({ title, details, year }: RowProps) => (
    <li>
        <div>
            <strong>{title}</strong>
            {details.map((detail) => detail && <span key={detail}>{detail}</span>)}
        </div>
        {year && <time>{year}</time>}
    </li>
);

export default Row;
