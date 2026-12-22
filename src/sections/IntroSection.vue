<script setup lang="ts">
import { christian } from "../assets/images";
import ScrollDownMouse from "../components/ScrollDownMouse.vue";
import { scrollToSection } from "../utils/scrollToSection";
</script>

<template>
    <section
        id="home"
        class="section md:flexcol-center max-md:pt-20 max-md:min-h-fit
            max-md:mb-24"
    >
        <div class="section__child flex max-md:flex-col max-md:space-y-6">
            <div>
                <h1 class="text-acc-1 font-robot text-4xl mb-1">
                    Hi I am christian
                </h1>
                <div class="w-[400px] max-md:w-full flexcol gap-y-1">
                    <p class="paragraph-lg leading-tight font-bold">
                        Full-Stack Web & Android App Developer
                    </p>
                    <div class="space-y-1">
                        <p class="paragraph-lg">
                            I build visually engaging websites and Android apps
                            with a focus on simplicity, elegance, and quality.
                        </p>
                        <p class="paragraph-lg">
                            Outside of web-app development, you'll find me
                            playing chess, watching movie or a TV show.
                        </p>
                        <p class="paragraph intro__location">
                            Based in houston, tx
                        </p>
                    </div>
                    <div
                        class="overflow-hidden rounded-full w-[250px]
                            aspect-square max-md:w-[200px] max-md:my-6
                            max-md:mx-auto mt-0.5"
                    >
                        <img
                            :src="christian"
                            alt="Christian photo"
                            class="object-cover object-[0%_20%] wh-full"
                        />
                    </div>
                </div>
            </div>
            <div class="wh-full self-center justify-self-center">
                <ScrollDownMouse @click="scrollToSection('portfolio')" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.intro__location {
    text-align: right;
    font-family: var(--ff-4);
    /* The italic is the cursive style of Victor Mono */
    font-style: italic;
}
</style>
