<script setup lang="ts">
import { useTemplateRef } from "vue";
import TopNav from "./components/TopNav.vue";
import { useTheme } from "./composables/useTheme";
import AboutMyWorkSection from "./sections/about/AboutMyWorkSection.vue";
import ContactSection from "./sections/contact/ContactSection.vue";
import IntroSection from "./sections/intro/IntroSection.vue";
import NowSection from "./sections/now/NowSection.vue";
import PortfolioSection from "./sections/portfolio/PortfolioSection.vue";

const isDarkMode = useTheme();
const contact = useTemplateRef("contact");
</script>

<template>
    <div class="flexcol">
        <TopNav v-model:is-dark-mode="isDarkMode" />
        <IntroSection />
        <PortfolioSection />
        <AboutMyWorkSection :is-dark-mode="isDarkMode" />
        <NowSection
            :is-dark-mode="isDarkMode"
            @join="contact?.highlightPills()"
        />
        <ContactSection ref="contact" :is-dark-mode="isDarkMode" />
    </div>
</template>
