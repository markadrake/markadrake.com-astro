import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { site } from "./site";

/*
	Draws the 1200 x 630 share image used when a page is posted on social media.
	Runs only while the site is being built, so none of this reaches the live server.
*/
export const ogImageSize = { width: 1200, height: 630 };

export interface OgImage {
	title: string;
	/** Oversized text behind the title. Posts use the year they were published. */
	backdrop?: string;
	/** Small line above the site address, such as the post's tags. */
	detail?: string;
}

const colors = {
	background: "#1e1e1e",
	foreground: "#ffffff",
	muted: "#b4b4b4",
	accent: "#da9e9e",
	backdrop: "#2f2f2f"
};

const fromRoot = (path: string) => readFile(resolve(process.cwd(), path));
const font = (weight: number) =>
	fromRoot(`node_modules/@fontsource/open-sans/files/open-sans-latin-${weight}-normal.woff`);

const assets = Promise.all([font(400), font(800), fromRoot("public/assets/mark-drake.jpg")]);

const box = (style: Record<string, unknown>, children?: unknown) => ({
	type: "div",
	props: { style: { display: "flex", ...style }, children }
});

const titleSize = (title: string) => {
	if (title.length <= 32) return 104;
	if (title.length <= 56) return 88;
	if (title.length <= 80) return 76;
	return 64;
};

export async function renderOgImage({ title, backdrop, detail }: OgImage) {
	const [regular, extraBold, avatar] = await assets;

	const tree = box(
		{
			position: "relative",
			flexDirection: "column",
			justifyContent: "space-between",
			width: "100%",
			height: "100%",
			boxSizing: "border-box",
			padding: "64px 72px",
			background: colors.background,
			color: colors.foreground,
			fontFamily: "Open Sans"
		},
		[
			backdrop &&
				box(
					{
						position: "absolute",
						right: 40,
						bottom: -40,
						color: colors.backdrop,
						fontSize: 320,
						fontWeight: 800,
						letterSpacing: "-0.04em",
						lineHeight: 1
					},
					backdrop
				),
			box(
				{
					maxWidth: 1040,
					fontSize: titleSize(title),
					fontWeight: 800,
					letterSpacing: "-0.025em",
					lineHeight: 1.12,
					textWrap: "balance"
				},
				title
			),
			box({ alignItems: "center", gap: 24 }, [
				{
					type: "img",
					props: {
						src: `data:image/jpeg;base64,${avatar.toString("base64")}`,
						width: 88,
						height: 88,
						style: { borderRadius: 24, objectFit: "cover" }
					}
				},
				box({ flexDirection: "column", gap: 2 }, [
					box({ fontSize: 32, fontWeight: 800 }, site.name),
					box(
						{ fontSize: 26, color: detail ? colors.accent : colors.muted },
						detail || "markadrake.com"
					)
				])
			])
		].filter(Boolean)
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], {
		...ogImageSize,
		fonts: [
			{ name: "Open Sans", data: regular, weight: 400, style: "normal" },
			{ name: "Open Sans", data: extraBold, weight: 800, style: "normal" }
		]
	});

	return sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toBuffer();
}
