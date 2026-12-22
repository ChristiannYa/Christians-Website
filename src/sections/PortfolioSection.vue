<script setup lang="ts">
import { useTemplateRef } from "vue";
import { controls } from "../assets/icons";
import PortfolioItem from "../components/PortfolioItem.vue";
import { useCarousel } from "../composables/useCarousel";
import { portfolio } from "../constants/portfolio";

const { currentIndex, syncCurrentIndex, showPrevious, showNext } = useCarousel(
    useTemplateRef<HTMLElement>("items"),
    portfolio.length,
);
</script>

<template>
    <section
        id="portfolio"
        class="section md:flexcol-center max-md:min-h-fit max-md:pb-6"
    >
        <div class="section__child pt-10">
            <div class="flexcol gap-y-1">
                <h1 class="subheading">Portfolio</h1>
                <div class="portfolio">
                    <aside class="portfolio__lengthInfo">
                        <div class="bg-acc-1 rounded-xl px-2 py-1">
                            <p class="text-white text-xs font-nunito">
                                {{ currentIndex + 1 }}/{{ portfolio.length }}
                            </p>
                        </div>
                    </aside>
                    <div
                        ref="items"
                        class="portfolio__items"
                        @scroll="syncCurrentIndex"
                    >
                        <PortfolioItem
                            v-for="item in portfolio"
                            :key="item.id"
                            :item="item"
                        />
                    </div>

                    <div class="portfolio__ctrlBtns">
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
            </div>
        </div>
    </section>
</template>
