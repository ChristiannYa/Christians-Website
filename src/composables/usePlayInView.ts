import { onMounted, onUnmounted, ref, watchEffect, type Ref } from "vue";
import { useMediaQuery } from "./useMediaQuery";

// Plays the video only while it's on screen, so it isn't downloaded in full
// before being reached. Stays on the first frame for reduced motion users
export function usePlayInView(video: Readonly<Ref<HTMLVideoElement | null>>) {
    const prefersReducedMotion = useMediaQuery(
        "(prefers-reduced-motion: reduce)",
    );
    const isInView = ref(false);

    const observer = new IntersectionObserver((entries) => {
        isInView.value = entries.at(-1)?.isIntersecting ?? false;
    });

    onMounted(() => {
        if (video.value) observer.observe(video.value);
    });
    onUnmounted(() => observer.disconnect());

    watchEffect(() => {
        if (isInView.value && !prefersReducedMotion.value) {
            // Rejects when paused before it starts, or when the browser
            // blocks autoplay. Either way the video just stays still
            video.value?.play().catch(() => {});
        } else {
            video.value?.pause();
        }
    });
}
