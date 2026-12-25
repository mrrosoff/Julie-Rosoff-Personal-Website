import type { ReactNode } from "react";

type SectionProps = { id: string; title: string; children: ReactNode };

const Section = ({ id, title, children }: SectionProps) => (
    <section className="section" id={id}>
        <h2>{title}</h2>
        {children}
    </section>
);

export default Section;
