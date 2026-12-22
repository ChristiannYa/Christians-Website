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
            <div class="contact__content">
                <h2 class="subheading">Contact Me</h2>
                <p class="paragraph-lg">
                    If there's something I can help you with, don't hesitate to
                    get in touch. I'm always open to hearing what you have in
                    mind!
                </p>
                <button
                    type="button"
                    class="contact__email mt-3 ml-auto"
                    :aria-label="
                        isCopied ? 'Email copied' : `Copy email ${EMAIL}`
                    "
                    @click="copyEmail"
                >
                    <span class="contact__address">{{ EMAIL }}</span>
                    <span class="contact__copy">
                        <img :src="copyIcon" alt="" class="contact__icon" />
                    </span>
                </button>
            </div>

            <div class="contact__footer flex flex-col mt-8 pt-6">
                <p class="paragraph text-sm">
                    ©{{ START_YEAR }}
                    <template v-if="currentYear > START_YEAR">
                        - ©{{ currentYear }}
                    </template>
                </p>
                <p class="paragraph text-sm">Christianwebdev</p>
                <p class="paragraph text-sm">All rights reserved</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.contact__content,
.contact__footer {
    width: min(100%, 800px);
}

/* Divider between the section and the footer */
.contact__footer {
    border-top: 1px dashed
        color-mix(in srgb, var(--text1-op-full) 40%, transparent);
}

.contact__email {
    --line: color-mix(in srgb, var(--text1-op-full) 15%, transparent);

    /* The paddings and the copy button scale with this size */
    font-size: 1rem;

    max-width: 100%;
    padding: 0.25em 0.25em 0.25em 0.875em;
    gap: 0.75em;

    width: fit-content;
    display: flex;
    align-items: center;

    border: 1px solid var(--line);
    border-radius: 9999px;
    color: var(--text1-op-full);
    transition: border-color 0.2s ease;
}

.contact__email:focus-visible {
    border-color: var(--acc-1);
}

@media (hover: hover) {
    .contact__email:hover {
        border-color: var(--acc-1);
    }
}

.contact__address {
    min-width: 0;
    overflow-wrap: anywhere;
    text-align: left;

    font-family: var(--ff-2);
}

/* Round backdrop which holds the copy icon */
.contact__copy {
    width: 1.875em;
    height: 1.875em;
    flex-shrink: 0;

    display: flex;
    justify-content: center;
    align-items: center;

    border-radius: 50%;
    background: var(--line);
}

.contact__icon {
    width: 1em;
    height: 1em;
}
</style>
