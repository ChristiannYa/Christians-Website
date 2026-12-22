import { ref } from "vue";
import { useEventListener } from "./useEventListener";

export function useMediaQuery(query: string) {
    const mediaQuery = window.matchMedia(query);
    const matches = ref(mediaQuery.matches);

    useEventListener(mediaQuery, "change", (e) => {
        matches.value = e.matches;
    });

    return matches;
}
