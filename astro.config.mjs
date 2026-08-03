import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
    site: "https://markadrake.com",
    integrations: [mdx(), sitemap(), svelte()],
    output: "server",
    adapter: netlify({
        dist: new URL("./dist/", import.meta.url)
    })
});