import { onBeforeUnmount, onMounted, type Ref } from "vue";

/**
 * Tells each target where it sits inside the container, so that they can all
 * paint their own slice of one shared sweep
 */
export function useSweepOffsets(
    container: Ref<HTMLElement | null>,
    selector: string,
) {
    let observer: ResizeObserver | null = null;

    onMounted(() => {
        const root = container.value;
        if (!root) return;

        const targets = root.querySelectorAll<HTMLElement>(selector);

        const measure = () => {
            const { left, width } = root.getBoundingClientRect();
            root.style.setProperty("--sweep-width", `${width}px`);

            for (const target of targets) {
                const offset = target.getBoundingClientRect().left - left;
                target.style.setProperty("--x", `${offset}px`);
            }
        };

        observer = new ResizeObserver(measure);
        observer.observe(root);
        targets.forEach((target) => observer?.observe(target));
    });

    onBeforeUnmount(() => observer?.disconnect());
}
