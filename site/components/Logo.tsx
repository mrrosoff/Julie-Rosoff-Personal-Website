/** A company or school logo, in white. Its name is always written beside it, so it needs no description. */
const Logo = ({ name }: { name: string }) => (
    <img
        className="logo"
        src={`/images/logos/${name}.webp`}
        width={32}
        height={32}
        loading="lazy"
        alt=""
    />
);

export default Logo;
