<script setup lang="ts">
import { computed, useTemplateRef } from "vue";
import { navLinks } from "../constants/navLinks";
import { useActiveSection } from "../composables/useActiveSection";
import { useSectionScrollMargin } from "../composables/useSectionScrollMargin";
import { scrollToSection } from "../utils/scrollToSection";
import MaskIcon from "./MaskIcon.vue";
import ToggleThemeBtn from "./ToggleThemeBtn.vue";

const isDarkMode = defineModel<boolean>("isDarkMode", { required: true });

const activeSection = useActiveSection();
useSectionScrollMargin(useTemplateRef<HTMLElement>("topnav"));

const links = computed(() =>
    navLinks.map(({ id, path, label, icon }) => {
        const sectionId = path.replace("#", "");
        const isActive = activeSection.value === sectionId;

        return { id, path, label, icon, sectionId, isActive };
    }),
);
</script>

<template>
    <header ref="topnav" class="topnav">
        <div class="topnav__content card">
            <ToggleThemeBtn v-model="isDarkMode" />
            <nav class="topnav__links">
                <a
                    v-for="link in links"
                    :key="link.id"
                    :href="link.path"
                    class="topnav__link"
                    :class="{ active: link.isActive }"
                    @click.prevent="scrollToSection(link.sectionId)"
                >
                    <span
                        class="min-[768px]:hidden"
                        role="img"
                        :aria-label="link.label"
                    >
                        <MaskIcon :src="link.icon" />
                    </span>
                    <span class="max-[768px]:hidden">{{ link.label }}</span>
                </a>
            </nav>
        </div>
    </header>
</template>

<style scoped>
.topnav {
    height: 100%;
    padding-left: 28px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    position: fixed;
    z-index: 10;
}

.topnav__content {
    padding: 14px 10px 10px;
    gap: 12px;
    border-radius: 24px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.topnav__links {
    /* Sets the links apart from the theme toggle */
    padding-top: 10px;
    border-top: 1px solid
        color-mix(in srgb, var(--text1-op-full) 15%, transparent);
    gap: 4px;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

.topnav__link {
    width: 96px;
    padding: 6px 0;
    border-radius: 9999px;

    font-family: var(--ff-3);
    font-weight: 600;
    color: var(--link-color);
    text-align: center;
    transition:
        color 0.2s ease,
        background-color 0.2s ease;
}

@media (hover: hover) {
    .topnav__link:hover {
        color: var(--hover-link-color);
        background: color-mix(
            in srgb,
            var(--text1-op-full) 10%,
            transparent
        );
    }
}

.topnav__link.active {
    color: var(--hover-link-active);
    background: color-mix(in srgb, var(--acc-1) 14%, transparent);
    font-weight: bold;
}

@media (max-width: 768px) {
    .topnav {
        width: 100%;
        height: fit-content;
        /* Evens out the space above the bar and below it, to the intro */
        margin-top: 15px;
        padding-left: 0;
    }

    .topnav__content {
        /* See-through, so that the page blurs behind the bar */
        background: color-mix(in srgb, var(--componentBg-2) 75%, transparent);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border-radius: 9999px;

        /* Same width as the sections */
        width: min(90%, 1200px);
        padding: 6px 8px 6px 14px;

        flex-direction: row;
        justify-content: space-between;
    }

    .topnav__links {
        flex-direction: row;
        padding-top: 0;
        border-top: none;
        gap: 2px;
    }

    .topnav__link {
        width: 40px;
        height: 36px;
        padding: 0;

        display: flex;
        justify-content: center;
        align-items: center;
    }
}
</style>
