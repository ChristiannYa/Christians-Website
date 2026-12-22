<script setup lang="ts">
import { skillAccents, type SkillName } from "../constants/skillAccents";

defineProps<{ skill: SkillName }>();
</script>

<template>
    <span class="skillText" :style="{ '--accent': skillAccents[skill][0] }">
        <slot>{{ skill }}</slot>
    </span>
</template>

<style scoped>
.skillText {
    font-family: var(--ff-4);
    /* The italic is the cursive style of Victor Mono */
    font-style: italic;
    font-weight: 600;
    /* Blended with the text color to stay readable in both themes */
    color: color-mix(
        in srgb,
        var(--accent) var(--accent-strength),
        var(--text1-op-full)
    );
}
</style>
