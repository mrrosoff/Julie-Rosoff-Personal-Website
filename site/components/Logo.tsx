/** A company or school logo, in white. Its name is always written beside it, so it needs no description. */
const Logo = ({ name }: { name: string }) => (
    <img
        className="logo"
        src={`/images/logos/${name}.webp`}
        width={28}
        height={28}
        loading="lazy"
        alt=""
    />
);

export default Logo;
