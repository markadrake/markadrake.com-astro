import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { posts } from "../lib/posts";
import { site } from "../lib/site";

export const prerender = true;

export const GET: APIRoute = (context) =>
	rss({
		title: site.name,
		description: site.description,
		site: context.site!,
		trailingSlash: false,
		customData: "<language>en-us</language>",
		items: posts.map(({ url, frontmatter }) => ({
			title: frontmatter.title,
			description: frontmatter.description,
			pubDate: new Date(frontmatter.published),
			categories: frontmatter.tags,
			link: url
		}))
	});
