<script setup lang="ts">
defineProps<{ src: string }>();
</script>

<template>
    <!-- A mask, so that the icon takes the text color -->
    <span class="maskIcon" :style="{ '--icon': `url(&quot;${src}&quot;)` }" />
</template>

<style scoped>
.maskIcon {
    display: block;
    width: 22px;
    height: 22px;

    background: currentColor;
    mask: var(--icon) center / contain no-repeat;
}
</style>
