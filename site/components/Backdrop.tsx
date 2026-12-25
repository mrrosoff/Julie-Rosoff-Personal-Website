/** Julie's photo, fixed behind the whole page. She stands on the right, leaving the left for text. */
const Backdrop = () => (
    <div className="backdrop">
        <picture>
            <source
                media="(max-width: 1000px), (max-aspect-ratio: 1/1)"
                type="image/webp"
                srcSet="/images/portrait-1491.webp"
            />
            <img
                src="/images/hero-1920.webp"
                srcSet="/images/hero-1920.webp 1920w, /images/hero-2560.webp 2560w, /images/hero-3263.webp 3263w"
                sizes="max(100vw, 179vh)"
                width={3263}
                height={1824}
                fetchPriority="high"
                alt="Dr. Julie Rosoff smiling in a garden, wearing a pale blue blazer"
            />
        </picture>
    </div>
);

export default Backdrop;
