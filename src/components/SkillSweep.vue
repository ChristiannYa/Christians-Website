<script setup lang="ts">
import { ref } from "vue";
import { useSweepOffsets } from "../composables/useSweepOffsets";

const container = ref<HTMLElement | null>(null);

useSweepOffsets(container, ".skillBadge__paint");
</script>

<template>
    <!-- A color band sweeps across every skill badge inside -->
    <div ref="container" class="skillSweep">
        <slot />
    </div>
</template>

<style scoped>
/* Registered so that it can be animated, and inherited by the badges */
@property --sweep-progress {
    syntax: "<number>";
    inherits: true;
    initial-value: 0;
}

.skillSweep {
    /* Width of the color band which crosses all the badges */
    --band: 16rem;

    animation: sweep 4s linear infinite;
}

@keyframes sweep {
    to {
        --sweep-progress: 1;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skillSweep {
        animation: none;
    }
}
</style>
