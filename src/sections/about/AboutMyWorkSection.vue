<script setup lang="ts">
import SkillText from "../../components/SkillText.vue";
import SkillGroups from "./SkillGroups.vue";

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
                            I build software that is
                            <b>reliable</b> and easy to use. I work across the
                            whole project, from interface design to application
                            logic and data.
                        </p>
                        <br />
                        <p>
                            My go-to tools are
                            <SkillText skill="Vue" /> with
                            <SkillText skill="TypeScript" /> for interfaces,
                            <SkillText skill="Express" />
                            for simple and quick APIs,
                            <SkillText skill="Kotlin" /> for Android,
                            <SkillText skill="PostgreSQL" /> for databases, and
                            <SkillText skill="Lua" /> to configure
                            <SkillText skill="Neovim" />, my main code editor.
                        </p>
                    </div>
                </div>

                <aside>
                    <SkillGroups :is-dark-mode="isDarkMode" />
                    <p class="paragraph text-sm text-center mt-2">
                        In the past, I've also worked with
                        <SkillText skill="Go" />, <SkillText skill="PHP" />,
                        and
                        <SkillText skill="NextJs" />
                        (<SkillText skill="React" />), but got the most
                        comfortable with the skills listed above.
                    </p>
                </aside>
            </div>
        </div>
    </section>
</template>

<style scoped>
.amw {
    /* Keeps the content from stretching flat on wide screens */
    max-width: 56rem;
    gap: 32px;

    display: flex;
    flex-direction: column;
}
</style>
