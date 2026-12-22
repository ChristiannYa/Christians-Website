import { skills } from "../assets/icons";
import type { HoverableIcon } from "../types/icons";

export interface Skill extends HoverableIcon {
    label: string;
}

export const skillsData: Skill[] = [
    {
        label: "HTML",
        ...skills.html,
    },
    {
        label: "CSS",
        ...skills.css,
    },
    {
        label: "Tailwind",
        ...skills.tw,
    },
    {
        label: "JavaScript",
        ...skills.js,
    },
    {
        label: "TypeScript",
        ...skills.ts,
    },
    {
        label: "VueJs",
        ...skills.vue,
    },
    {
        label: "TanStack Query",
        ...skills.tanStackQuery,
    },
    {
        label: "Kotlin",
        ...skills.kotlin,
    },
    {
        label: "Jetpack Compose",
        ...skills.jetpackCompose,
    },
    {
        label: "PostgreSQL",
        ...skills.psql,
    },
];
