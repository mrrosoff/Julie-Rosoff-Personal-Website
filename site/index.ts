/** Animates the menu. Without this script its links still work as plain jumps down the page. */
const nav = document.querySelector("nav");
if (!nav) {
    throw Error("Missing Menu");
}

/** Moves the highlight to the current link. It slides there once it has a place to start from. */
function moveHighlight(menu: HTMLElement) {
    const link = menu.querySelector<HTMLElement>("[aria-current]");
    menu.style.setProperty("--x", `${(link?.offsetLeft ?? 0).toString()}px`);
    menu.style.setProperty("--y", `${(link?.offsetTop ?? 0).toString()}px`);
    menu.style.setProperty("--width", `${(link?.offsetWidth ?? 0).toString()}px`);
    menu.style.setProperty("--height", `${(link?.offsetHeight ?? 0).toString()}px`);
    requestAnimationFrame(() => {
        menu.toggleAttribute("data-ready", Boolean(link?.offsetWidth));
    });
}

const reading = new IntersectionObserver(
    (entries) => {
        for (const { target, isIntersecting } of entries) {
            const link = nav.querySelector(`a[href="#${target.id}"]`);
            if (isIntersecting) {
                link?.setAttribute("aria-current", "true");
            } else {
                link?.removeAttribute("aria-current");
            }
        }
        moveHighlight(nav);
    },
    // A line 40% of the way down the screen: the section crossing it is the one being read.
    { rootMargin: "-40% 0px -60% 0px" }
);
document.querySelectorAll("main section[id], footer[id]").forEach((section) => {
    reading.observe(section);
});

new ResizeObserver(() => {
    moveHighlight(nav);
}).observe(nav);

/** Fades to the chosen section, rather than scrolling past everything in between. */
nav.addEventListener("click", (event) => {
    const link = (event.target as Element).closest("a");
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey;
    // Keyboards report no clicks. The browser's own jump moves their focus to the section too.
    const fromKeyboard = event.detail === 0;
    const canFade =
        "startViewTransition" in document &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!link || opensElsewhere || fromKeyboard || !canFade) {
        return;
    }

    const section = document.querySelector(link.hash);
    event.preventDefault();
    document.startViewTransition(() => {
        window.history.pushState(null, "", link.hash);
        section?.scrollIntoView({ behavior: "instant" });
        section?.animate(
            [
                { opacity: 0, translate: "0 20px" },
                { opacity: 1, translate: "0 0" }
            ],
            // Waits for the old text to fade, so the two never overlap.
            {
                delay: 150,
                duration: 450,
                easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                fill: "backwards"
            }
        );
    });
});
