/** A company or school logo, in white. Its name is always written beside it, so it needs no description. */
const Logo = ({ name }: { name: string }) => (
    <img src={`/images/logos/${name}.webp`} width={20} height={20} loading="lazy" alt="" />
);

export default Logo;
