<script setup lang="ts">
import { useTemplateRef } from "vue";
import { usePlayInView } from "../../composables/usePlayInView";

defineProps<{ src: string; label: string }>();

usePlayInView(useTemplateRef<HTMLVideoElement>("video"));
</script>

<template>
    <video
        ref="video"
        :src="src"
        :aria-label="label"
        preload="metadata"
        muted
        loop
        playsinline
    />
</template>

<style scoped>
/* Holds the space until the video's own size is known */
video {
    aspect-ratio: 16 / 10;
}
</style>
