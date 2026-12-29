<script setup lang="ts">
import { computed } from "vue";
import type { Skill } from "../constants/skills";

const props = defineProps<{
    skill: Skill;
    isDarkMode: boolean;
}>();

const backgroundColor = computed(() => (props.isDarkMode ? "" : ""));

// Gradient stops which spread the colors over the element. A gradient needs at
// least two of them, so a single color is repeated
const accentStops = computed(() => {
    const [first, ...rest] = props.skill.accents;

    return [first, ...(rest.length ? rest : [first])].join(", ");
});
</script>

<template>
    <span
        class="skillBadge relative inline-flex items-center pr-4
            max-[769px]:text-sm rounded-xl cursor-default"
        :style="{
            backgroundColor,
            '--accent-stops': accentStops,
        }"
    >
        <!-- The logo is a mask, so that it can be painted like the name -->
        <span
            class="skillBadge__icon skillBadge__paint w-14 h-14
                max-[769px]:w-10 max-[769px]:h-10"
            :style="{ '--icon': `url(&quot;${skill.icon}&quot;)` }"
        />
        <!-- The italic is the cursive style of Victor Mono -->
        <span
            class="skillBadge__label skillBadge__paint
                font-[family-name:var(--ff-4)] italic font-semibold"
        >
            {{ skill.label }}
        </span>
        <!-- The backdrop keeps the emblem visible outside the badge -->
        <span
            v-if="skill.emblem"
            class="absolute -top-2 -right-1.5 p-0.5 rounded-full bg-inherit"
        >
            <span
                class="skillBadge__emblem skillBadge__paint block w-4 h-4"
                :style="{ '--icon': `url(&quot;${skill.emblem}&quot;)` }"
            />
        </span>
    </span>
</template>

<style scoped>
.skillBadge__paint {
    background-image: linear-gradient(90deg, var(--accent-stops));
}

.skillBadge__icon,
.skillBadge__emblem {
    mask: var(--icon) center / contain no-repeat;
}

.skillBadge__label {
    /* The text is painted by the background so that it can show a gradient */
    background-clip: text;
    -webkit-text-fill-color: transparent;
}
</style>
