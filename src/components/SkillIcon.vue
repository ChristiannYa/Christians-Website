<script setup lang="ts">
import { computed } from "vue";
import type { Skill } from "../constants/skills";

const props = defineProps<{
    skill: Skill;
    isDarkMode: boolean;
}>();

// The logo color also paints the emblem
const BADGE_COLORS: Record<
    "dark" | "light",
    { bg: string; label: string; logo: string }
> = {
    dark: {
        bg: "#a3a6b0",
        label: "#242938",
        logo: "#242938",
    },
    light: {
        bg: "#242938",
        label: "#d4d4d8",
        logo: "#ffffff",
    },
};

const colors = computed(() =>
    props.isDarkMode ? BADGE_COLORS.dark : BADGE_COLORS.light,
);

// Gradient stops which spread the colors over the element, each one blended
// with the base color. A gradient needs at least two of them, so a single
// color is repeated
const accentStops = computed(() => {
    const [first, ...rest] = props.skill.accents;

    return [first, ...(rest.length ? rest : [first])]
        .map(
            (accent) =>
                `color-mix(in srgb, currentColor var(--accent-cover), ${accent})`,
        )
        .join(", ");
});

// Every badge has its own pace and starting point, so that they light up at
// random. The negative delay starts the animation partway through
const highlightDuration = 5 + Math.random() * 5;
const highlightDelay = -Math.random() * highlightDuration;
</script>

<template>
    <span
        class="skillBadge relative inline-flex items-center pr-4
            max-[769px]:text-sm rounded-xl cursor-default"
        :style="{
            backgroundColor: colors.bg,
            color: colors.label,
            '--accent-stops': accentStops,
            '--highlight-duration': `${highlightDuration}s`,
            '--highlight-delay': `${highlightDelay}s`,
        }"
    >
        <!-- The logo is a mask, so that it can be painted like the name -->
        <span
            class="skillBadge__icon skillBadge__paint w-14 h-14
                max-[769px]:w-10 max-[769px]:h-10"
            :style="{
                '--icon': `url(&quot;${skill.icon}&quot;)`,
                color: colors.logo,
            }"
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
                :style="{
                    '--icon': `url(&quot;${skill.emblem}&quot;)`,
                    color: colors.logo,
                }"
            />
        </span>
    </span>
</template>

<style scoped>
/* How much of the accent colors is hidden by the base color. Registered so that
 * it can be animated, and inherited by the painted elements */
@property --accent-cover {
    syntax: "<percentage>";
    inherits: true;
    initial-value: 100%;
}

.skillBadge {
    animation: highlight var(--highlight-duration) ease-in-out
        var(--highlight-delay) infinite;
}

@keyframes highlight {
    0%,
    60%,
    100% {
        --accent-cover: 100%;
    }

    75%,
    85% {
        --accent-cover: 0%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skillBadge {
        animation: none;
    }
}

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
