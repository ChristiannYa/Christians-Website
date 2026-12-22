import { portfolio as portfolioImages } from "../assets/images";
import { portfolio as portfolioVideos } from "../assets/videos";

export interface PortfolioTool {
    id: number;
    skill: string;
}

export interface PortfolioPreview {
    type: "image" | "video";
    src: string;
}

export interface PortfolioProject {
    id: number;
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

const websites: PortfolioProject[] = [
    {
        id: 1,
        title: "Haute Bridal Glam",
        preview: { type: "image", src: portfolioImages.hatebridalglam },
        tools: [
            { id: 1, skill: "React" },
            { id: 2, skill: "Tailwind" },
            { id: 3, skill: "Gsap" },
        ],
        desc: "Bridal makeup artist, serving weddings in Texas. Showcases clients services, expertise, packages, and a minimal animation for the landing page, in an elegant interface.",
        link: "https://hautebridalglam.netlify.app/",
    },
    {
        id: 2,
        title: "Prime Builders CPT",
        preview: { type: "image", src: portfolioImages.primeBuildersCPT },
        tools: [
            { id: 1, skill: "Express" },
            { id: 2, skill: "React" },
            { id: 3, skill: "Tailwind" },
            { id: 4, skill: "Gsap" },
        ],
        desc: "Professional construction website showcasing high-quality home building services. Designed with a clean, modern layout, bilingual accessibility, and a contact form built with Express.",
        link: "https://primebuilderscpt.com/",
    },
    {
        id: 3,
        title: "TG Photography",
        preview: { type: "image", src: portfolioImages.taniaPhotography },
        tools: [
            { id: 1, skill: "Express" },
            { id: 2, skill: "React" },
            { id: 3, skill: "Tailwind" },
        ],
        desc: "Modern photography portfolio website. Features beautiful galleries, team member's profiles, and a contact form, built with Express.",
        link: "https://taniagutti.com/",
    },
    {
        id: 4,
        title: "Vadas 3D Studio",
        preview: { type: "image", src: portfolioImages.vadas3dstudio },
        tools: [
            { id: 1, skill: "Nextjs" },
            { id: 2, skill: "Redux" },
            { id: 3, skill: "Tailwind" },
        ],
        desc: "Full-stack 3D modeling and rendering website. Features a portfolio gallery, and a login/signup authentication system to purchase selected services. Built with Nextjs and Redux Toolkit.",
        link: "https://vadas3dstudio.vercel.app/",
    },
];

const webApps: PortfolioProject[] = [
    {
        id: 1,
        title: "CSVIS",
        preview: { type: "video", src: portfolioVideos.csvis },
        tools: [
            { id: 1, skill: "Vue" },
            { id: 2, skill: "TypeScript" },
            { id: 3, skill: "Vite" },
        ],
        desc: "Drawing tool for coordinate graphs and line charts. Sketch geometry, algebra, and physics in 2D or 3D, with drawings saved as you edit. Built with Vue and no graphics libraries.",
        link: "https://csvis.netlify.app/",
    },
];

export const portfolioGroups: PortfolioGroup[] = [
    { id: 1, title: "Websites", projects: websites },
    { id: 2, title: "Web Apps", projects: webApps },
];
