// Splitting text with `\` leaves the next line's indentation in it
const collapseSpaces = (text: string) => text.replace(/\s+/g, " ");

// Search results and link previews. vite.config.js puts these in index.html
// as they are, so they can't have double quotes
export const pageMeta = {
    title: "Christian Lopez | Web & Software Developer in Houston, TX",
    description: collapseSpaces(
        "Web and software developer in Houston, TX. I build business \
         websites and custom software, from interface design to backend \
         and data.",
    ),
};
