// Colors of each skill's logo, main color first
export const skillAccents = {
    Express: ["#81CD39"],
    Kotlin: ["#7F52FF", "#C711E1", "#E44857"],
    Nextjs: ["#007ACC"],
    PostgreSQL: ["#336791", "#FFFFFF"],
    React: ["#00D8FF"],
    Rust: ["#CE422B"],
    SQL: ["#336791"],
    Tailwind: ["#14C6B7", "#38BDF8"],
    TypeScript: ["#007ACC"],
    Vue: ["#41B883", "#35495E"],
    Neovim: ["#57A143", "#16B0ED"],
    Kitty: ["#C9A06A"],
    CachyOS: ["#00CCFF", "#00AA88"],
    Godot: ["#478CBF"],
    Blender: ["#E87D0D", "#265787"],
};

export type SkillName = keyof typeof skillAccents;
