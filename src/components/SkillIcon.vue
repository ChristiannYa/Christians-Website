<script setup lang="ts">
import { computed, ref } from "vue";
import { useMediaQuery } from "../composables/useMediaQuery";
import type { Skill } from "../constants/skills";

const props = defineProps<{
    skill: Skill;
    isDarkMode: boolean;
}>();

const isHovered = ref(false);
const canHover = useMediaQuery("(hover: hover)");

const iconSource = computed(() => {
    const { light, lightHover, dark, darkHover } = props.skill;

    if (isHovered.value && canHover.value) {
        return props.isDarkMode ? lightHover : darkHover;
    }
    return props.isDarkMode ? light : dark;
});
</script>

<template>
    <img
        :src="iconSource"
        :alt="skill.label"
        class="w-[3.25rem] h-[3.25rem] max-[769px]:w-12 max-[769px]:h-12"
        width="18"
        height="18"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
    />
</template>
