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

    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.skillGroup {
    /* No side padding, the longest badges need the full width of a column */
    padding: 4px 0;

    /* A fainter version of the card, so that it stays in the background */
    background: color-mix(in srgb, var(--componentBg-2) 50%, transparent);
    border: 1px solid color-mix(in srgb, var(--text1-op-full) 7%, transparent);
    border-radius: 1rem;
}

.skillsContainer {
    /* Centers the stack while its icons stay aligned to the left */
    width: fit-content;
    margin: 0 auto;

    gap: 0.5rem;

    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.skillBadge {
    /* Matches the blank space that the icons have on their left */
    padding-right: 0.5em;
}

@media (max-width: 520px) {
    .skillGroups {
        gap: 6px;

        container-type: inline-size;
    }

    .skillGroup {
        padding: 2px;
    }

    /* Shrinks the badges with the columns, so that the longest ones fit */
    .skillBadge {
        padding-right: 0.33em;
        font-size: min(0.875rem, 4cqw - 1.2px);
    }

    .skillBadge :deep(.skillBadge__icon) {
        width: 2em;
        height: 2em;
    }
}
</style>
