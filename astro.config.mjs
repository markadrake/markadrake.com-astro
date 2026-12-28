import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";

import svelte from "@astrojs/svelte";

import expressiveCode from "astro-expressive-code";

import { unified } from "@astrojs/markdown-remark";
import { remarkAlert } from "remark-github-blockquote-alert";

// https://astro.build/config
export default defineConfig({
    site: "https://markadrake.com",
    integrations: [expressiveCode(), mdx(), sitemap(), svelte()],
    markdown: {
        processor: unified({ remarkPlugins: [remarkAlert] })
    },
    redirects: {
        "/posts": "/"
    },
    output: "server",
    adapter: netlify({
        dist: new URL("./dist/", import.meta.url)
    })
});
