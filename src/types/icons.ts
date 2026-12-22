export interface ThemedIcon {
    dark: string;
    light: string;
}

export interface NavigationIcon extends ThemedIcon {
    active: string;
}

export interface HoverableIcon extends ThemedIcon {
    darkHover: string;
    lightHover: string;
}
