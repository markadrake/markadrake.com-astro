import moment from "moment";

export interface PostFrontmatter {
	title: string;
	description: string;
	published: string;
	tags: string[];
	draft?: boolean;
	showTopicOutline?: boolean;
}

export interface Post {
	url: string;
	slug: string;
	frontmatter: PostFrontmatter;
}

const modules = import.meta.glob<{ url?: string; frontmatter: PostFrontmatter }>(
	"./../pages/posts/**/*.mdx",
	{ eager: true }
);

/** Every published post, newest first. */
export const posts: Post[] = Object.values(modules)
	.filter(({ url, frontmatter }) => url && !frontmatter.draft)
	.map(({ url, frontmatter }) => ({
		url: url!,
		slug: url!.split("/").filter(Boolean).at(-1)!,
		frontmatter
	}))
	.sort((a, b) => b.frontmatter.published.localeCompare(a.frontmatter.published));

export const formatDate = (published: string) => moment.utc(published).format("MMMM Do, YYYY");
