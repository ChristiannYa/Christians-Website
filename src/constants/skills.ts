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

const rust: Skill = {
    label: "Rust",
    accents: skillAccents.Rust,
    icon: skills.rust,
};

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
            rust,
            {
                label: "SQL",
                accents: skillAccents.SQL,
                icon: skills.sql,
            },
            {
                label: "Lua",
                accents: skillAccents.Lua,
                icon: skills.lua,
            },
        ],
    },
    {
        title: "Frameworks",
        skills: [
            {
                label: "Vue",
                accents: skillAccents.Vue,
                icon: skills.vue,
            },
            {
                label: "ExpressJs",
                accents: skillAccents.Express,
                icon: skills.express,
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
            {
                label: "Zsh",
                accents: skillAccents.Zsh,
                icon: skills.zsh,
            },
            {
                label: "PostgreSQL",
                accents: skillAccents.PostgreSQL,
                icon: skills.psql,
            },
        ],
    },
];

/** What I'm working with and learning at the moment */
export const currentSkills: Skill[] = [
    rust,
    {
        label: "Godot",
        accents: skillAccents.Godot,
        icon: skills.godot,
    },
    {
        label: "Blender",
        accents: skillAccents.Blender,
        icon: skills.blender,
    },
];
