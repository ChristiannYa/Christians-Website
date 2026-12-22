import { onMounted, ref } from "vue";
import { useEventListener } from "./useEventListener";

// How far below the top of the viewport (px) a section becomes the active one
const ACTIVATION_OFFSET = 360;

export function useActiveSection() {
    const activeSection = ref<string | null>(null);

    const updateActiveSection = () => {
        const position = window.scrollY + ACTIVATION_OFFSET;

        document
            .querySelectorAll<HTMLElement>(".section")
            .forEach((section) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;

                if (position >= top && position < bottom) {
                    activeSection.value = section.id;
                }
            });
    };

    onMounted(updateActiveSection);
    useEventListener(window, "scroll", updateActiveSection);

    return activeSection;
}
