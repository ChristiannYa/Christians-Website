<script setup lang="ts">
import { computed, ref } from "vue";
import { miscellaneous } from "../assets/icons";

const props = defineProps<{ isDarkMode: boolean }>();

const EMAIL = "chris.lopez.webdev@gmail.com";
const START_YEAR = 2024;
const COPIED_FEEDBACK_MS = 2000;

const currentYear = new Date().getFullYear();
const isCopied = ref(false);

const copyIcon = computed(() => {
    const { checkMark, copy } = miscellaneous;
    const icon = isCopied.value ? checkMark : copy;

    return props.isDarkMode ? icon.light : icon.dark;
});

const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    isCopied.value = true;
    setTimeout(() => (isCopied.value = false), COPIED_FEEDBACK_MS);
};
</script>

<template>
    <div id="contact" class="section min-h-fit pt-14 pb-8 max-md:pt-20">
        <div class="section__child">
            <div class="contact__card p-4 rounded-2xl">
                <h2 class="subheading">Contact Me</h2>
                <p class="paragraph-lg">
                    If you've liked my work, and would like to reach for more
                    information, you'll find my email below. I'd love to hear
                    about your ideas and how I can help you bring them to life.
                </p>
                <div class="flex items-center flex-wrap gap-x-2 mt-1 w-fit">
                    <p class="paragraph-lg mt-1">{{ EMAIL }}</p>
                    <button
                        class="flex-center w-[17px] h-[17px]"
                        aria-label="copy-email"
                        @click="copyEmail"
                    >
                        <img
                            :src="copyIcon"
                            :alt="isCopied ? 'Copied' : 'Copy email'"
                            width="17"
                            height="17"
                        />
                    </button>
                </div>
            </div>

            <div class="flex flex-col mt-12">
                <p class="paragraph-lg">
                    ©{{ START_YEAR }}
                    <template v-if="currentYear > START_YEAR">
                        - ©{{ currentYear }}
                    </template>
                </p>
                <p class="paragraph-lg">Christianwebdev</p>
                <p class="paragraph-lg">All rights reserved</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.contact__card {
    width: min(100%, 800px);
    background: var(--componentBg-2);
}
</style>
