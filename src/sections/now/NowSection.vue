<script setup lang="ts">
import SkillIcon from "../../components/SkillIcon.vue";
import SkillText from "../../components/SkillText.vue";
import { currentSkills } from "../../constants/skills";
import { scrollToSection } from "../../utils/scrollToSection";

defineProps<{ isDarkMode: boolean }>();
const emit = defineEmits<{ join: [] }>();

const goToContact = () => {
    scrollToSection("contact");
    emit("join");
};
</script>

<template>
    <section id="now" class="section md:flexcol-center max-md:min-h-fit">
        <div class="section__child pt-10">
            <h1 class="subheading">What I've Been Up To</h1>

            <div class="now__card card p-4 rounded-2xl">
                <p class="paragraph-lg">
                    Writing UDP netcode in <SkillText skill="Rust" /> for
                    multiplayer games. A personal project to learn and slowly
                    transition towards <b>game development</b>.
                </p>
                <p class="paragraph-lg mt-3">
                    I'm also learning the <SkillText skill="Godot" /> engine
                    and picking up <SkillText skill="Blender" />.
                </p>

                <div class="now__skills">
                    <SkillIcon
                        v-for="skill in currentSkills"
                        :key="skill.label"
                        :skill="skill"
                        :is-dark-mode="isDarkMode"
                    />
                </div>

                <h2 class="paragraph-lg font-semibold">
                    I'm open for some help with
                </h2>
                <ul class="paragraph-lg list-disc pl-5">
                    <li>Art: character and world modeling, music, and more</li>
                    <li>Code: game scripting and netcode</li>
                </ul>

                <p class="paragraph-lg mt-3">
                    <a
                        href="#contact"
                        class="underline hover:text-acc-1"
                        @click.prevent="goToContact"
                    >
                        Want to join in?
                    </a>
                </p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.now__card {
    width: min(100%, 800px);
}

.now__skills {
    margin: 20px 0;
    gap: 0.5rem;

    display: flex;
    flex-wrap: wrap;
}
</style>
