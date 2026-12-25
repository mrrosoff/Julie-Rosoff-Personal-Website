const LINKS = [
    { text: "Home", id: "home" },
    { text: "About", id: "about" },
    { text: "Specialties", id: "specialties" },
    { text: "Fees", id: "fees" },
    { text: "Training", id: "training" },
    { text: "Contact", id: "contact" }
];

const Header = () => (
    <header className="header">
        <nav aria-label="Main">
            {LINKS.map(({ text, id }) => (
                <a key={id} href={id === "home" ? "/" : `/#${id}`}>
                    {text}
                </a>
            ))}
        </nav>
    </header>
);

export default Header;
