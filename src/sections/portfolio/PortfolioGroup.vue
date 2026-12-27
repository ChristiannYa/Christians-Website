<script setup lang="ts">
import { useTemplateRef } from "vue";
import { controls } from "../../assets/icons";
import { useCarousel } from "../../composables/useCarousel";
import type { PortfolioGroup } from "../../constants/portfolio";
import PortfolioItem from "./PortfolioItem.vue";

const props = defineProps<{ group: PortfolioGroup }>();

const { currentIndex, syncCurrentIndex, showPrevious, showNext } = useCarousel(
    useTemplateRef<HTMLElement>("items"),
    props.group.projects.length,
);
</script>

<template>
    <div class="portfolio">
        <h2 class="portfolio__title">{{ group.title }}</h2>
        <aside v-if="group.projects.length > 1" class="portfolio__lengthInfo">
            <div class="bg-acc-1 rounded-xl px-2 py-1">
                <p class="text-white text-xs font-shantellSans">
                    {{ currentIndex + 1 }}/{{ group.projects.length }}
                </p>
            </div>
        </aside>
        <div ref="items" class="portfolio__items" @scroll="syncCurrentIndex">
            <PortfolioItem
                v-for="project in group.projects"
                :key="project.title"
                :item="project"
            />
        </div>

        <div v-if="group.projects.length > 1" class="portfolio__ctrlBtns">
            <button
                class="portfolio__ctrlBtn"
                aria-label="Previous item"
                @click="showPrevious"
            >
                <img
                    :src="controls.left.icon"
                    alt="Previous"
                    width="18"
                    height="18"
                />
            </button>
            <button
                class="portfolio__ctrlBtn"
                aria-label="Next item"
                @click="showNext"
            >
                <img
                    :src="controls.right.icon"
                    alt="Next"
                    width="18"
                    height="18"
                />
            </button>
        </div>
    </div>
</template>

<style scoped>
.portfolio {
    position: relative;
}

.portfolio__title {
    font-family: var(--ff-3);
    font-size: 1.2rem;
    color: var(--acc-1);
}

.portfolio__lengthInfo {
    display: none;
}

.portfolio__items {
    gap: 1rem;
    display: grid;
    /* At most 4 columns. `auto-fill` keeps the empty ones, so a group with few
       projects has cards of the same size as the other groups */
    grid-template-columns: repeat(
        auto-fill,
        minmax(max(18.75rem, (100% - 3rem) / 4), 1fr)
    );
}

.portfolio__ctrlBtns {
    display: none;
}

.portfolio__ctrlBtn {
    background: var(--acc-1);
    border-radius: 100%;
    width: 2rem;
    height: 2rem;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.portfolio__ctrlBtn:hover img {
    transition: transform 0.5s ease;
}

.portfolio__ctrlBtn:first-child:hover img {
    transform: rotate(-10deg);
}

.portfolio__ctrlBtn:last-child:hover img {
    transform: rotate(10deg);
}

@media (max-width: 48rem) {
    .portfolio__lengthInfo {
        width: 100%;

        display: flex;
        justify-content: end;
        align-items: center;

        position: absolute;
        top: 0;
        right: 0;
    }

    .portfolio__items {
        overflow-x: scroll;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;

        gap: 0 2rem;
        display: flex;
    }

    .portfolio__items::-webkit-scrollbar {
        display: none;
    }
}

/* Only for devices that support hover */
@media (max-width: 48rem) and (hover: hover) {
    .portfolio__ctrlBtns {
        width: 100%;
        margin-top: 1rem;
        column-gap: 1rem;

        display: flex;
    }
}
</style>
