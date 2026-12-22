<script setup lang="ts">
import SkillIcon from "../components/SkillIcon.vue";
import { deliverItems } from "../constants/deliver";
import { skillsData } from "../constants/skills";

defineProps<{ isDarkMode: boolean }>();
</script>

<template>
    <section id="whatIDo" class="section md:flexcol-center max-md:min-h-fit">
        <div class="section__child pt-10">
            <h1 class="subheading">About My Work</h1>

            <div class="amw">
                <div class="amw__sectionOne">
                    <div class="paragraph-lg pt-1 pb-4">
                        <p>
                            I specialize in developing <b>websites</b> and
                            <b>Android applications</b> that balance aesthetics
                            and user experience. I use technologies like
                            <span class="font-[600]">VueJs</span> and
                            <span class="font-[600]">Tailwind</span> for the
                            interface,
                            <span class="font-[600]">Kotlin</span> for backend
                            and/or Android development, and
                            <span class="font-[600]">PostgreSQL</span> for
                            database management. My development process covers
                            every layer of your website or application,
                            including interface design, application logic, and
                            backend integration, ensuring a seamless user
                            experience
                        </p>
                    </div>

                    <h3 class="paragraph-lg">
                        Here is what I offer when creating your web-app:
                    </h3>

                    <ul>
                        <li v-for="item in deliverItems" :key="item.id">
                            <img
                                :src="
                                    isDarkMode ? item.iconLight : item.iconDark
                                "
                                alt=""
                            />
                            {{ item.text }}
                        </li>
                    </ul>
                </div>

                <aside class="amw__sectionTwo">
                    <h3 class="paragraph-lg mb-3 text-center">
                        <b>Skills</b>
                    </h3>
                    <div class="skillsContainer">
                        <SkillIcon
                            v-for="skill in skillsData"
                            :key="skill.label"
                            :skill="skill"
                            :is-dark-mode="isDarkMode"
                        />
                    </div>
                </aside>
            </div>
        </div>
    </section>
</template>

<style scoped>
.amw {
    gap: 32px;

    display: flex;
}

.amw__sectionOne {
    width: 70%;
}

.amw__sectionOne ul {
    padding-top: 12px;
    gap: 12px 0;

    display: flex;
    flex-direction: column;
}

.amw__sectionOne li {
    font-family: var(--ff-3);
    font-size: 1rem;
    color: var(--text1-op-md);

    display: flex;
    gap: 0 14px;
}

.amw__sectionOne li img {
    width: 20px;
    aspect-ratio: 1 / 1;
}

.amw__sectionTwo {
    width: 30%;
}

.skillsContainer {
    width: 100%;
    margin: 0 auto;
    padding: 12px;

    gap: 24px;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

@media (max-width: 1024px) {
    .amw {
        flex-direction: column;
    }

    .amw__sectionOne,
    .amw__sectionTwo {
        width: 100%;
    }
}

@media (max-width: 768px) {
    .amw__sectionOne li {
        width: 100%;
    }
}
</style>
