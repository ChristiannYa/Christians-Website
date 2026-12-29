<script setup lang="ts">
import { christian } from "../../assets/images";
import { scrollToSection } from "../../utils/scrollToSection";
import ScrollDownMouse from "./ScrollDownMouse.vue";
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
                    Christian Lopez
                </h1>
                <div class="w-[400px] max-md:w-full flexcol gap-y-1">
                    <p class="paragraph-lg leading-tight font-bold">
                        Web &amp; Software Developer
                    </p>
                    <div class="space-y-1">
                        <p class="paragraph-lg">
                            I build websites for businesses, and custom
                            software designed around what you need.
                        </p>
                        <p class="paragraph-lg">
                            I enjoy building software that is simple, unique,
                            and well done.
                        </p>
                        <p class="paragraph-lg">
                            During my free time, you'll find me playing chess,
                            watching a movie or a TV show, or learning
                            <a
                                href="#now"
                                class="underline hover:text-acc-1"
                                @click.prevent="scrollToSection('now')"
                            >
                                game development</a
                            >.
                        </p>
                    </div>
                    <div
                        class="flex flex-col items-end gap-3 mt-6 max-md:mb-6"
                    >
                        <div
                            class="overflow-hidden rounded-full w-[250px]
                                aspect-square max-md:w-[200px] mt-0.5 shrink-0"
                        >
                            <img
                                :src="christian"
                                alt="Christian photo"
                                class="object-cover object-[0%_20%] wh-full"
                            />
                        </div>
                        <p class="paragraph intro__location">
                            Based in houston, tx
                        </p>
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
    font-family: var(--ff-4);
    /* The italic is the cursive style of Victor Mono */
    font-style: italic;
}
</style>
