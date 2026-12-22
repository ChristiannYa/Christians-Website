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
            <nav class="topnav__links flex-center gap-x-4">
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
