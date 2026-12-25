import type { ReactNode } from "react";

type RowProps = { mark?: ReactNode; title: string; details: (string | undefined)[]; year?: number };

const Row = ({ mark, title, details, year }: RowProps) => (
    <li>
        {mark}
        <strong>{title}</strong>
        {year && <time>{year}</time>}
        {details.map((detail) => detail && <span key={detail}>{detail}</span>)}
    </li>
);

export default Row;
