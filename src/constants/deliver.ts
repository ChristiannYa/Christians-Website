import { deliver } from "../assets/icons";

export interface DeliverItem {
    id: number;
    text: string;
    iconLight: string;
    iconDark: string;
}

export const deliverItems: DeliverItem[] = [
    {
        id: 1,
        text: "Custom responsive websites tailored to your needs.",
        iconLight: deliver.layout.light,
        iconDark: deliver.layout.dark,
    },
    {
        id: 2,
        text: "Modern and user-friendly designs that turn your ideas into a reality.",
        iconLight: deliver.modern.light,
        iconDark: deliver.modern.dark,
    },
    {
        id: 3,
        text: "Websites and Apps that are functional, accessible, and intuitive for all users.",
        iconLight: deliver.intuitive.light,
        iconDark: deliver.intuitive.dark,
    },
    {
        id: 4,
        text: "Reliable and maintainable applications built for long-term use.",
        iconLight: deliver.longTerm.light,
        iconDark: deliver.longTerm.dark,
    },
];
