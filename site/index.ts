/** Marks the menu link of the section being read. The page works fully without it. */
const observer = new IntersectionObserver(
    (entries) => {
        for (const { target, isIntersecting } of entries) {
            const link = document.querySelector(`nav a[href="#${target.id}"]`);
            if (isIntersecting) {
                link?.setAttribute("aria-current", "true");
            } else {
                link?.removeAttribute("aria-current");
            }
        }
    },
    // A line 40% of the way down the screen: the section crossing it is the one being read.
    { rootMargin: "-40% 0px -60% 0px" }
);

document.querySelectorAll("main section[id], footer[id]").forEach((section) => {
    observer.observe(section);
});
