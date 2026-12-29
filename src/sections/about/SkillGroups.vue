<script setup lang="ts">
import SkillIcon from "../../components/SkillIcon.vue";
import { skillGroups } from "../../constants/skills";

defineProps<{ isDarkMode: boolean }>();
</script>

<template>
    <div class="skillGroups">
        <div v-for="group in skillGroups" :key="group.title" class="skillGroup">
            <!-- Hidden for style purposes only. It stays in the page so that
                 AIs, site crawlers and screen readers can still read it.
                 Crawlers that don't run JavaScript won't see it, nor any other
                 text of the site, unless the page is prerendered to static
                 HTML at build time -->
            <h4 class="sr-only">{{ group.title }}</h4>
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
.skillGroups {
    gap: 8px;

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.skillGroup {
    padding: 12px;

    /* A fainter version of the card, so that it stays in the background */
    background: color-mix(in srgb, var(--componentBg-2) 50%, transparent);
    border: 1px solid color-mix(in srgb, var(--text1-op-full) 7%, transparent);
    border-radius: 1rem;

    /* Groups share a row while each has room for a badge */
    flex: 1 1 12.5rem;
}

.skillsContainer {
    width: 100%;
    margin: 0 auto;

    gap: 0.5rem;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

@media (max-width: 768px) {
    .skillGroups {
        flex-direction: column;
    }

    .skillGroup {
        /* A flex basis would set the height in a column */
        flex: none;
    }
}
</style>
