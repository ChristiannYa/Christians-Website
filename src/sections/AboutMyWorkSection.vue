<script setup lang="ts">
import SkillGroups from "../components/SkillGroups.vue";
import SkillText from "../components/SkillText.vue";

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
                            <br />
                            My go-to tools are
                            <SkillText skill="Vue">VueJs</SkillText> with
                            <SkillText skill="TypeScript" /> for interfaces,
                            <SkillText skill="Express">ExpressJs</SkillText>
                            for simple and quick APIs,
                            <SkillText skill="Kotlin" /> for Android, and
                            <SkillText skill="PostgreSQL" /> for databases.
                        </p>
                    </div>
                </div>

                <aside>
                    <SkillGroups :is-dark-mode="isDarkMode" />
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

.amw__sectionOne p .skillText {
    font-size: 0.875em;
}
</style>
