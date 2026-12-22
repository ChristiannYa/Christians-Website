import { navigation } from "../assets/icons";

export interface NavLink {
    id: number;
    path: string;
    label: string;
    icon: string;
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
        icon: navigation.work,
    },
    { id: 4, path: "#now", label: "Now", icon: navigation.now },
    {
        id: 5,
        path: "#contact",
        label: "Contact",
        icon: navigation.contact,
    },
];
