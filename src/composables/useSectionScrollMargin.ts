import { onMounted, type Ref } from "vue";
import { useEventListener } from "./useEventListener";

const MOBILE_MAX_WIDTH = 768;
const TOPNAV_OVERLAP = 18;

// On mobile the nav sits on top of the page, so sections need a scroll margin
// to not end up behind it when scrolled into view
export function useSectionScrollMargin(
    topnav: Readonly<Ref<HTMLElement | null>>,
) {
    const updateScrollMargin = () => {
        if (!topnav.value) return;

        const isMobile = window.innerWidth <= MOBILE_MAX_WIDTH;
        const margin = isMobile
            ? topnav.value.offsetHeight - TOPNAV_OVERLAP
            : 0;

        document
            .querySelectorAll<HTMLElement>(".section")
            .forEach((section) => {
                section.style.scrollMarginTop = `${margin}px`;
            });
    };

    onMounted(updateScrollMargin);
    useEventListener(window, "resize", updateScrollMargin);
}
