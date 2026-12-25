/** Animates the menu and the scroll arrow. Without this script their links still work. */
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

/** Fades the arrow for good once the page has clearly been scrolled, not just nudged. */
function retireArrow() {
    if (window.scrollY > window.innerHeight / 4) {
        document.documentElement.toggleAttribute("data-scrolled", true);
        window.removeEventListener("scroll", retireArrow);
    }
}
window.addEventListener("scroll", retireArrow);
