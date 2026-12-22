import { navigation } from "../assets/icons";
import type { NavigationIcon } from "../types/icons";

export interface NavLink {
    id: number;
    path: string;
    label: string;
    icon: NavigationIcon;
}

export const navLinks: NavLink[] = [
    { id: 1, path: "#home", label: "Home", icon: navigation.home },
    {
        id: 2,
        path: "#portfolio",
        label: "Portfolio",
        icon: navigation.portfolio,
    },
    {
        id: 3,
        path: "#whatIDo",
        label: "Work",
        icon: navigation.about,
    },
    { id: 4, path: "#now", label: "Now", icon: navigation.now },
    {
        id: 5,
        path: "#contact",
        label: "Contact",
        icon: navigation.contact,
    },
];
