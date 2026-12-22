import { onMounted, ref, type Ref } from "vue";

// `container` is the template ref of a horizontally scrollable element whose
// children are the items, all of the same width
export function useCarousel(
    container: Readonly<Ref<HTMLElement | null>>,
    itemCount: number,
) {
    const currentIndex = ref(0);

    const getItemWidth = () => {
        const item = container.value?.firstElementChild;
        return item instanceof HTMLElement ? item.offsetWidth : 0;
    };

    const syncCurrentIndex = () => {
        const itemWidth = getItemWidth();
        if (!container.value || !itemWidth) return;

        const index = Math.round(container.value.scrollLeft / itemWidth);
        currentIndex.value = Math.max(0, Math.min(index, itemCount - 1));
    };

    const scrollToIndex = (index: number) => {
        container.value?.scrollTo({
            left: index * getItemWidth(),
            behavior: "smooth",
        });
    };

    const showPrevious = () =>
        scrollToIndex((currentIndex.value - 1 + itemCount) % itemCount);
    const showNext = () => scrollToIndex((currentIndex.value + 1) % itemCount);

    onMounted(syncCurrentIndex);

    return { currentIndex, syncCurrentIndex, showPrevious, showNext };
}
