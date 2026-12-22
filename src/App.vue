<script setup lang="ts">
import TopNav from "./components/TopNav.vue";
import { useTheme } from "./composables/useTheme";
import AboutMyWorkSection from "./sections/AboutMyWorkSection.vue";
import ContactSection from "./sections/ContactSection.vue";
import IntroSection from "./sections/IntroSection.vue";
import NowSection from "./sections/NowSection.vue";
import PortfolioSection from "./sections/PortfolioSection.vue";

const isDarkMode = useTheme();
</script>

<template>
    <div class="flexcol">
        <TopNav v-model:is-dark-mode="isDarkMode" />
        <IntroSection />
        <PortfolioSection />
        <AboutMyWorkSection :is-dark-mode="isDarkMode" />
        <NowSection :is-dark-mode="isDarkMode" />
        <ContactSection :is-dark-mode="isDarkMode" />
    </div>
</template>
