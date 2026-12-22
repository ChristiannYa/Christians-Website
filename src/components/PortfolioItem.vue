<script setup lang="ts">
import type { PortfolioProject } from "../constants/portfolio";
import { skillAccents } from "../constants/skillAccents";
import PortfolioVideo from "./PortfolioVideo.vue";

defineProps<{ item: PortfolioProject }>();
</script>

<template>
    <div class="portfolio__items__item">
        <div class="flex-col mb-1">
            <h3 class="portfolio__items__title">{{ item.title }}</h3>
        </div>
        <div class="portfolio__items__preview">
            <a
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-center"
            >
                <PortfolioVideo
                    v-if="item.preview.type === 'video'"
                    :src="item.preview.src"
                    :label="item.title"
                />
                <img
                    v-else
                    loading="lazy"
                    :src="item.preview.src"
                    :alt="item.title"
                />
            </a>
        </div>
        <div class="gap-x-1 flex flex-wrap mt-1">
            <span
                v-for="tool in item.tools"
                :key="tool.id"
                class="portfolio__items__skill"
                :style="{ '--accent': skillAccents[tool.skill] }"
            >
                {{ tool.skill }}
            </span>
        </div>
        <p class="paragraph">{{ item.desc }}</p>
    </div>
</template>

<style scoped>
.portfolio__items__title {
    font-family: var(--ff-3);
    font-weight: 600;
    font-size: 1.3rem;
    color: var(--text1-op-full);
}

.portfolio__items__preview {
    border-radius: 0.25rem;
    overflow: hidden;
    position: relative;
}

.portfolio__items__preview img,
.portfolio__items__preview video {
    width: 100%;
    height: 100%;
    transition: transform 0.3s ease;
}

.portfolio__items__skill {
    font-family: var(--ff-4);
    /* The italic is the cursive style of Victor Mono */
    font-style: italic;
    font-weight: 500;
    font-size: 0.875rem;
    /* Blended with the text color to stay readable in both themes */
    color: color-mix(in srgb, var(--accent) 55%, var(--text1-op-full));
}

@media (max-width: 48rem) {
    .portfolio__items__item {
        scroll-snap-align: center;
        width: 100%;
        flex-shrink: 0;
    }
}

@media (min-width: 48rem) and (hover: hover) {
    .portfolio__items__preview::after {
        content: "";
        background: var(--componentBg-1);
        transition: background 0.3s ease;
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        bottom: 0;
    }

    .portfolio__items__preview:hover {
        cursor: pointer;
    }

    .portfolio__items__preview:hover img,
    .portfolio__items__preview:hover video {
        transform: scale(1.05);
    }

    .portfolio__items__preview:hover::after {
        background: rgba(255, 255, 255, 0);
        z-index: -1;
    }
}
</style>
