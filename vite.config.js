import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { pageMeta } from "./src/constants/pageMeta.ts";

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue()],
    define: {
        // Used in index.html as %PAGE_TITLE% and %PAGE_DESCRIPTION%
        "import.meta.env.PAGE_TITLE": JSON.stringify(pageMeta.title),
        "import.meta.env.PAGE_DESCRIPTION": JSON.stringify(
            pageMeta.description,
        ),
    },
});
