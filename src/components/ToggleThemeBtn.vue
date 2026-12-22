<script setup lang="ts">
const isDarkMode = defineModel<boolean>({ required: true });
</script>

<template>
    <div class="toggle-switch">
        <input
            id="themeToggle"
            v-model="isDarkMode"
            type="checkbox"
            class="checkbox"
        />
        <label class="switch-label" for="themeToggle">
            <span class="slider"></span>
        </label>
    </div>
</template>
