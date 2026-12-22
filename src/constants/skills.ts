import { skills } from "../assets/icons";
import { skillAccents } from "./skillAccents";

export interface Skill {
    icon: string;
    label: string;
    accents: string[];
    /** Small image pinned to the top right corner of the badge */
    emblem?: string;
}

export interface SkillGroup {
    title: string;
    skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
    {
        title: "Languages",
        skills: [
            {
                label: "TypeScript",
                accents: skillAccents.TypeScript,
                icon: skills.ts,
            },
            {
                label: "Kotlin",
                accents: skillAccents.Kotlin,
                icon: skills.kotlin,
            },
            {
                label: "Rust",
                accents: skillAccents.Rust,
                icon: skills.rust,
            },
            {
                label: "SQL",
                accents: skillAccents.SQL,
                icon: skills.sql,
            },
        ],
    },
    {
        title: "Frameworks",
        skills: [
            {
                label: "VueJs",
                accents: skillAccents.Vue,
                icon: skills.vue,
            },
            {
                label: "Tailwind",
                accents: skillAccents.Tailwind,
                icon: skills.tw,
            },
        ],
    },
    {
        title: "Tools",
        skills: [
            {
                label: "CachyOS",
                accents: skillAccents.CachyOS,
                icon: skills.cachyos,
                emblem: skills.tux,
            },
            {
                label: "Neovim",
                accents: skillAccents.Neovim,
                icon: skills.neovim,
            },
            {
                label: "Kitty",
                accents: skillAccents.Kitty,
                icon: skills.kitty,
            },
        ],
    },
];
