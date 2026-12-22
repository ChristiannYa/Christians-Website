import { ref, watch, watchEffect } from "vue";
import { useMediaQuery } from "./useMediaQuery";

// Starts from the system theme. The returned ref can be toggled by hand, and
// a later system theme change overrides it
export function useTheme() {
    const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
    const isDarkMode = ref(prefersDark.value);

    watch(prefersDark, (value) => {
        isDarkMode.value = value;
    });

    watchEffect(() => {
        document.documentElement.setAttribute(
            "data-theme",
            isDarkMode.value ? "dark" : "light",
        );
    });

    return isDarkMode;
}
