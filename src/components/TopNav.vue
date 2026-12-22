<script setup lang="ts">
import { computed, useTemplateRef } from "vue";
import { navLinks } from "../constants/navLinks";
import { useActiveSection } from "../composables/useActiveSection";
import { useSectionScrollMargin } from "../composables/useSectionScrollMargin";
import type { NavigationIcon } from "../types/icons";
import { scrollToSection } from "../utils/scrollToSection";
import ToggleThemeBtn from "./ToggleThemeBtn.vue";

const isDarkMode = defineModel<boolean>("isDarkMode", { required: true });

const activeSection = useActiveSection();
useSectionScrollMargin(useTemplateRef<HTMLElement>("topnav"));

const getIconSource = (icon: NavigationIcon, isActive: boolean) => {
    if (isActive) return icon.active;
    return isDarkMode.value ? icon.light : icon.dark;
};

const links = computed(() =>
    navLinks.map(({ id, path, label, icon }) => {
        const sectionId = path.replace("#", "");
        const isActive = activeSection.value === sectionId;

        return {
            id,
            path,
            label,
            sectionId,
            isActive,
            iconSource: getIconSource(icon, isActive),
        };
    }),
);
</script>

<template>
    <header ref="topnav" class="topnav">
        <div class="topnav__content">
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
                    <span class="min-[768px]:hidden">
                        <img
                            :src="link.iconSource"
                            :alt="link.label"
                            class="w-6"
                            width="18"
                            height="18"
                        />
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

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    position: fixed;
    z-index: 10;
}

.topnav__content {
    padding: 0px 52px;
    gap: 16px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.topnav__links {
    gap: 18px 16px;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

.topnav__link {
    width: 76px;
    font-family: var(--ff-3);
    font-weight: 600;
    color: var(--link-color);
    text-align: center;
    transition: color 0.2s ease;
}

@media (min-width: 768px) {
    .topnav__link:hover {
        color: var(--hover-link-color);
    }
}

.topnav__link.active {
    color: var(--hover-link-active);
    font-weight: bold;
}

@media (max-width: 768px) {
    .topnav {
        width: 100%;
        height: fit-content;
        margin-top: 12px;
    }

    .topnav__content {
        background: var(--componentBg-2);
        backdrop-filter: blur(2.5px);
        -webkit-backdrop-filter: blur(2.5px);
        border-radius: 12px;

        width: 90%;
        padding: 8px;

        flex-direction: row;
        justify-content: space-between;
    }

    .topnav__links {
        flex-direction: row;
        padding: 4px 0;
    }

    .topnav__link {
        width: fit-content;
    }
}
</style>
