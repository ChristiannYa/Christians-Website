<script setup lang="ts">
import { computed } from "vue";
import type { Skill } from "../constants/skills";

const props = defineProps<{
    skill: Skill;
    isDarkMode: boolean;
}>();

// Gradient stops which spread the colors over the element, between the edges
const accentStops = computed(() => {
    const [first, ...rest] = props.skill.accents;
    const last = rest.pop() ?? first;

    return [
        `${first} var(--edge)`,
        ...rest,
        `${last} calc(100% - var(--edge))`,
    ].join(", ");
});
</script>

<template>
    <span
        class="skillBadge relative inline-flex items-center pr-4 max-[769px]:text-sm rounded-xl cursor-default"
        :class="
            isDarkMode
                ? 'bg-[#d4d4d8] text-[#242938]'
                : 'bg-[#242938] text-[#d4d4d8]'
        "
        :style="{
            '--accent-stops': accentStops,
        }"
    >
        <!-- The logo is a mask, so that it can be painted like the name -->
        <span
            class="skillBadge__icon skillBadge__paint w-14 h-14 max-[769px]:w-10 max-[769px]:h-10"
            :class="isDarkMode ? 'text-[#242938]' : 'text-white'"
            :style="{ '--icon': `url(&quot;${skill.icon}&quot;)` }"
        />
        <!-- The italic is the cursive style of Victor Mono -->
        <span
            class="skillBadge__label skillBadge__paint font-[family-name:var(--ff-4)] italic font-semibold"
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
                :class="isDarkMode ? 'text-[#242938]' : 'text-white'"
                :style="{ '--icon': `url(&quot;${skill.emblem}&quot;)` }"
            />
        </span>
    </span>
</template>

<style scoped>
.skillBadge {
    /* Soft edges of the color band */
    --edge: 6ch;
}

.skillBadge__paint {
    background-color: currentColor;
    background-image: linear-gradient(
        90deg,
        transparent,
        var(--accent-stops),
        transparent
    );
    background-repeat: no-repeat;
    background-size: var(--band) 100%;
    /* The band goes from just left of the container to just right of it, and
     * --x places the element's slice of that sweep */
    background-position: calc(
            var(--sweep-progress) * (var(--sweep-width, 0px) + var(--band)) -
                var(--band) - var(--x, 0px)
        )
        0;
}

.skillBadge__icon,
.skillBadge__emblem {
    mask: var(--icon) center / contain no-repeat;
}

.skillBadge__label {
    /* The text is painted by the background so that the band can cross it */
    background-clip: text;
    -webkit-text-fill-color: transparent;
}
</style>
