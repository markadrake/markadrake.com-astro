import type { APIRoute, GetStaticPaths } from "astro";
import { renderOgImage, type OgImage } from "../../lib/og-image";
import { posts } from "../../lib/posts";

export const prerender = true;

export const getStaticPaths = (() => [
	{
		params: { slug: "default" },
		props: { title: "Web Development, Extended Reality, and More" }
	},
	{
		params: { slug: "how-its-made" },
		props: { title: "How It's Made" }
	},
	...posts.map(({ slug, frontmatter }) => ({
		params: { slug },
		props: {
			title: frontmatter.title,
			backdrop: frontmatter.published.slice(0, 4),
			detail: frontmatter.tags.join("  /  ")
		}
	}))
]) satisfies GetStaticPaths;

export const GET: APIRoute<OgImage> = async ({ props }) => {
	const image = await renderOgImage(props);
	return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/png" } });
};
