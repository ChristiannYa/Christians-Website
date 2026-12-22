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

<style scoped>
.toggle-switch {
    position: relative;
    width: 60px;
    height: 30px;
    --light: #d4d4d8;
    --dark: var(--bg-color);
}

.switch-label {
    display: block;
    width: 100%;
    height: 30px;
    background-color: var(--light);
    border-radius: 25px;
    cursor: pointer;
    border: 2px solid #242938;
    position: relative;
}

.checkbox {
    display: none;
}

.checkbox:checked + .switch-label {
    background-color: var(--dark);
    border: 2px solid var(--text1-op-full);
}

.slider {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 25px;
    transition: 0.3s;
}

.slider::before {
    content: "";
    position: absolute;
    top: 5px;
    left: 4px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    transition: 0.3s;
    background-color: var(--acc-1);
}

.checkbox:checked + .switch-label .slider::before {
    transform: translateX(30px);
    -webkit-box-shadow: inset 8px -4px 0px 0px var(--text1-op-full);
    box-shadow: inset 8px -4px 0px 0px var(--text1-op-full);
    background-color: var(--dark); /* has to match background */
}
</style>
