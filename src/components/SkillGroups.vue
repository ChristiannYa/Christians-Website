<script setup lang="ts">
import { skillGroups } from "../constants/skills";
import SkillIcon from "./SkillIcon.vue";
import SkillSweep from "./SkillSweep.vue";

defineProps<{ isDarkMode: boolean }>();
</script>

<template>
    <SkillSweep class="skillGroups">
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
    </SkillSweep>
</template>

<style scoped>
.skillGroups {
    gap: 8px;

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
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
</style>
