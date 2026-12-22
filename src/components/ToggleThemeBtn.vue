<script setup lang="ts">
import { navigation } from "../assets/icons";
import MaskIcon from "./MaskIcon.vue";

const isDarkMode = defineModel<boolean>({ required: true });
</script>

<template>
    <button
        type="button"
        role="switch"
        class="themeToggle"
        aria-label="Dark theme"
        :aria-checked="isDarkMode"
        @click="isDarkMode = !isDarkMode"
    >
        <!-- Slides from left (light) to right (dark) -->
        <span
            class="themeToggle__knob"
            :class="{ 'themeToggle__knob--dark': isDarkMode }"
        >
            <MaskIcon
                class="themeToggle__icon"
                :src="isDarkMode ? navigation.moon : navigation.sun"
            />
        </span>
    </button>
</template>

<style scoped>
.themeToggle {
    /* As wide as the nav links below */
    align-self: stretch;
    height: 30px;
    padding: 3px;
    flex-shrink: 0;

    border-radius: 9999px;
    background: color-mix(in srgb, var(--text1-op-full) 10%, transparent);
}

.themeToggle__knob {
    width: 24px;
    height: 24px;

    display: flex;
    justify-content: center;
    align-items: center;

    border-radius: 50%;
    color: var(--acc-1);
    background: color-mix(in srgb, var(--acc-1) 14%, transparent);
    transition: margin-left 0.3s ease;
}

.themeToggle__knob--dark {
    /* The far end of the track, whatever its width */
    margin-left: calc(100% - 24px);
}

.themeToggle .themeToggle__icon {
    width: 15px;
    height: 15px;
}

@media (max-width: 768px) {
    .themeToggle {
        width: 56px;
        align-self: center;
    }
}
</style>
