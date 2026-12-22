import { portfolio as portfolioImages } from "../assets/images";
import { portfolio as portfolioVideos } from "../assets/videos";
import type { SkillName } from "./skillAccents";

export interface PortfolioTool {
    id: number;
    skill: SkillName;
}

export interface PortfolioPreview {
    type: "image" | "video";
    src: string;
}

export interface PortfolioProject {
    title: string;
    preview: PortfolioPreview;
    tools: PortfolioTool[];
    desc: string;
    link: string;
}

export interface PortfolioGroup {
    id: number;
    title: string;
    projects: PortfolioProject[];
}

const hauteBridalGlam: PortfolioProject = {
    title: "Haute Bridal Glam",
    preview: { type: "image", src: portfolioImages.hatebridalglam },
    tools: [{ id: 1, skill: "React" }],
    desc: "Bridal makeup artist, serving weddings in Texas. Showcases clients services, expertise, packages, and a minimal animation for the landing page, in an elegant interface.",
    link: "https://hautebridalglam.netlify.app/",
};

const primeBuilders: PortfolioProject = {
    title: "Prime Builders CPT",
    preview: { type: "image", src: portfolioImages.primeBuildersCPT },
    tools: [
        { id: 1, skill: "Express" },
        { id: 2, skill: "React" },
    ],
    desc: "Professional construction website showcasing high-quality home building services. Designed with a clean, modern layout, bilingual accessibility, and a contact form built with Express.",
    link: "https://primebuilderscpt.com/",
};

const tgPhotography: PortfolioProject = {
    title: "TG Photography",
    preview: { type: "image", src: portfolioImages.taniaPhotography },
    tools: [
        { id: 1, skill: "Express" },
        { id: 2, skill: "React" },
    ],
    desc: "Modern photography portfolio website. Features beautiful galleries, team member's profiles, and a contact form, built with Express.",
    link: "https://taniagutti.com/",
};

const vadasStudio: PortfolioProject = {
    title: "Vadas 3D Studio",
    preview: { type: "image", src: portfolioImages.vadas3dstudio },
    tools: [{ id: 1, skill: "Nextjs" }],
    desc: "Full-stack 3D modeling and rendering website. Features a portfolio gallery, and a login/signup authentication system to purchase selected services. Built with Nextjs and Redux Toolkit.",
    link: "https://vadas3dstudio.vercel.app/",
};

const csvis: PortfolioProject = {
    title: "CSVIS",
    preview: { type: "video", src: portfolioVideos.csvis },
    tools: [
        { id: 1, skill: "Vue" },
        { id: 2, skill: "TypeScript" },
    ],
    desc: "Drawing tool for coordinate graphs and line charts. Sketch geometry, algebra, and physics in 2D or 3D, with drawings saved as you edit. Built with Vue and no graphics libraries.",
    link: "https://csvis.netlify.app/",
};

// Cards show in the order of these lists
const webApps = [csvis];

const websites = [
    vadasStudio,
    tgPhotography,
    hauteBridalGlam,
    primeBuilders,
    //
];

export const portfolioGroups: PortfolioGroup[] = [
    { id: 1, title: "Web Apps", projects: webApps },
    { id: 2, title: "Websites", projects: websites },
];
