<script setup lang="ts">
import { ref } from "vue";
import { useSweepOffsets } from "../composables/useSweepOffsets";
import { skillGroups } from "../constants/skills";
import SkillIcon from "./SkillIcon.vue";

defineProps<{ isDarkMode: boolean }>();

const container = ref<HTMLElement | null>(null);

useSweepOffsets(container, ".skillBadge__paint");
</script>

<template>
    <div ref="container" class="skillGroups">
        <div v-for="group in skillGroups" :key="group.title" class="skillGroup">
            <h4 class="text-center font-semibold">{{ group.title }}</h4>
            <div class="skillsContainer">
                <SkillIcon
                    v-for="skill in group.skills"
                    :key="skill.label"
                    :skill="skill"
                    :is-dark-mode="isDarkMode"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Registered so that it can be animated, and inherited by the badges */
@property --sweep-progress {
    syntax: "<number>";
    inherits: true;
    initial-value: 0;
}

.skillGroups {
    /* Width of the color band which crosses all the badges */
    --band: 16rem;

    gap: 8px;

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;

    animation: sweep 4s linear infinite;
}

.skillGroup {
    /* Groups share a row while each has room for a badge */
    flex: 1 1 11rem;
}

.skillsContainer {
    width: 100%;
    margin: 0 auto;
    padding: 12px;

    gap: 0.5rem;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

@keyframes sweep {
    to {
        --sweep-progress: 1;
    }
}

@media (max-width: 768px) {
    .skillGroups {
        flex-direction: column;
        align-items: stretch;
    }

    .skillGroup {
        /* A flex basis would set the height in a column */
        flex: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skillGroups {
        animation: none;
    }
}
</style>
