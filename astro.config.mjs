import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";

import svelte from "@astrojs/svelte";

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
    site: "https://markadrake.com",
    integrations: [expressiveCode(), mdx(), sitemap(), svelte()],
    output: "server",
    adapter: netlify({
        dist: new URL("./dist/", import.meta.url)
    })
});
