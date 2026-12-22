<script setup lang="ts">
import PortfolioGroup from "../components/PortfolioGroup.vue";
import { portfolioGroups } from "../constants/portfolio";
</script>

<template>
    <section
        id="portfolio"
        class="section md:flexcol-center max-md:min-h-fit max-md:pb-6"
    >
        <div class="section__child pt-10">
            <h1 class="subheading">Portfolio</h1>
            <div class="flexcol gap-y-8">
                <PortfolioGroup
                    v-for="group in portfolioGroups"
                    :key="group.id"
                    :group="group"
                />
            </div>
        </div>
    </section>
</template>
