/** Julie's photo, fixed behind the whole page. She stands on the right, leaving the left for text. */
const Backdrop = () => (
    <div className="backdrop">
        <picture>
            <source
                media="(max-width: 1000px), (max-aspect-ratio: 1/1)"
                type="image/webp"
                srcSet="/images/portrait-750.webp 750w, /images/portrait-1200.webp 1200w"
                sizes="max(100vw, 100vh)"
            />
            <img
                src="/images/hero-1920.webp"
                srcSet="/images/hero-1280.webp 1280w, /images/hero-1920.webp 1920w, /images/hero-2560.webp 2560w"
                sizes="max(100vw, 179vh)"
                width={2560}
                height={1431}
                fetchPriority="high"
                alt="Dr. Julie Rosoff smiling in a garden, wearing a pale blue blazer"
            />
        </picture>
    </div>
);

export default Backdrop;
