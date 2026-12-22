<script setup lang="ts">
import type { PortfolioProject } from "../constants/portfolio";
import PortfolioVideo from "./PortfolioVideo.vue";

defineProps<{ item: PortfolioProject }>();
</script>

<template>
    <div class="portfolio__items__item">
        <div class="flex-col mb-1">
            <h3 class="title-lg">{{ item.title }}</h3>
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
            >
                {{ tool.skill }}
            </span>
        </div>
        <p class="paragraph">{{ item.desc }}</p>
    </div>
</template>
