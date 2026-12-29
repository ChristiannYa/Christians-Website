// Slightly under 1, since rounding can keep a fully visible element below it
const VISIBLE_RATIO = 0.9;

/** Calls back a single time, as soon as the element is on screen */
export function onceInView(element: Element, callback: () => void) {
    const observer = new IntersectionObserver(
        (entries) => {
            const ratio = entries.at(-1)?.intersectionRatio ?? 0;
            if (ratio < VISIBLE_RATIO) return;

            observer.disconnect();
            callback();
        },
        { threshold: VISIBLE_RATIO },
    );

    observer.observe(element);
}
