<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { miscellaneous, socials } from "../../assets/icons";
import MaskIcon from "../../components/MaskIcon.vue";
import { copyText } from "../../utils/copyText";
import { onceInView } from "../../utils/onceInView";
import BorderTrail from "./BorderTrail.vue";

const EMAIL = "chris.lopez.webdev@gmail.com";
const GITHUB_NAME = "ChristiannYa";
const GITHUB_URL = `https://github.com/${GITHUB_NAME}`;
const START_YEAR = 2024;
const COPIED_FEEDBACK_MS = 6000;

const currentYear = new Date().getFullYear();
const isCopied = ref(false);

const pills = useTemplateRef<HTMLElement>("pills");
const isHighlighted = ref(false);

const copyIcon = computed(() =>
    isCopied.value ? miscellaneous.checkMark : miscellaneous.copy,
);

const copyEmail = async () => {
    if (!(await copyText(EMAIL))) return;

    isCopied.value = true;
    setTimeout(() => (isCopied.value = false), COPIED_FEEDBACK_MS);
};

const highlightPills = () => {
    if (!pills.value) return;

    onceInView(pills.value, () => (isHighlighted.value = true));
};

defineExpose({ highlightPills });
</script>

<template>
    <div id="contact" class="section min-h-fit pt-14 pb-8 max-md:pt-20">
        <div class="section__child">
            <div class="contact__content">
                <h2 class="subheading">Contact Me</h2>
                <p class="paragraph-lg">
                    If there's something I can help you with, don't hesitate to
                    get in touch. I'm always open to hear what you have in
                    mind!
                </p>
                <div ref="pills" class="flex flex-col items-end gap-2 mt-3">
                    <a
                        class="contact__pill"
                        :href="GITHUB_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span class="contact__address">{{ GITHUB_NAME }}</span>
                        <MaskIcon :src="socials.github" class="contact__icon" />
                        <BorderTrail
                            v-if="isHighlighted"
                            @animationend="isHighlighted = false"
                        />
                    </a>
                    <button
                        type="button"
                        class="contact__pill"
                        :aria-label="
                            isCopied ? 'Email copied' : `Copy email ${EMAIL}`
                        "
                        @click="copyEmail"
                    >
                        <span class="contact__address">{{ EMAIL }}</span>
                        <MaskIcon :src="copyIcon" class="contact__icon" />
                        <BorderTrail
                            v-if="isHighlighted"
                            @animationend="isHighlighted = false"
                        />
                    </button>
                </div>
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

.contact__pill {
    --line: color-mix(in srgb, var(--text1-op-full) 15%, transparent);

    /* The paddings and the icon scale with this size */
    font-size: 1rem;

    max-width: 100%;
    min-height: 2.5em;
    padding: 0.25em 0.875em;
    gap: 0.75em;

    display: flex;
    align-items: center;
    position: relative;

    border: 1px solid var(--line);
    border-radius: 9999px;
    color: var(--text1-op-full);
}

.contact__pill:focus-visible {
    border-color: var(--acc-1);
}

.contact__address {
    min-width: 0;
    overflow-wrap: anywhere;
    text-align: left;

    font-family: var(--ff-2);
}

.contact__icon {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
}
</style>
