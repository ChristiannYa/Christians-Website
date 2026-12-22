<script setup lang="ts">
import { useTemplateRef } from "vue";
import { controls } from "../assets/icons";
import { useCarousel } from "../composables/useCarousel";
import type { PortfolioGroup } from "../constants/portfolio";
import PortfolioItem from "./PortfolioItem.vue";

const props = defineProps<{ group: PortfolioGroup }>();

const { currentIndex, syncCurrentIndex, showPrevious, showNext } = useCarousel(
    useTemplateRef<HTMLElement>("items"),
    props.group.projects.length,
);
</script>

<template>
    <div class="portfolio">
        <h2 class="subheading-2 mb-1">{{ group.title }}</h2>
        <aside v-if="group.projects.length > 1" class="portfolio__lengthInfo">
            <div class="bg-acc-1 rounded-xl px-2 py-1">
                <p class="text-white text-xs font-nunito">
                    {{ currentIndex + 1 }}/{{ group.projects.length }}
                </p>
            </div>
        </aside>
        <div ref="items" class="portfolio__items" @scroll="syncCurrentIndex">
            <PortfolioItem
                v-for="project in group.projects"
                :key="project.id"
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
