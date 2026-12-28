# markadrake.com

Astro website for Mark Drake's personal website.

## Posts

Each post is an MDX file in `src/pages/posts/<slug>/`. Its frontmatter needs `title`,
`description` (up to about 155 characters, used by search engines and link previews),
`published`, and `tags`.

The build creates a 1200 x 630 share image for every post at `/og/<slug>.png` from its title,
year, and tags. The design lives in `src/lib/og-image.ts`. Search and social tags are in
`src/components/Seo.astro`.

To hide a draft, start its folder name with an underscore.

## Code blocks

Markdown and MDX code fences are rendered with Expressive Code. Include a language after
the opening fence to enable syntax highlighting. Code blocks include copy controls and line
numbers by default, use at least `2rem` of vertical spacing, and scroll when taller than
`80vh`.

````md
```js title="example.js" {2} startLineNumber=10
const greeting = "Hello";
console.log(greeting);
```
````

Fence options include:

- `title="example.js"` adds an editor frame and filename.
- `{2}` or `{2-4}` highlights specific lines.
- `startLineNumber=10` changes the first displayed line number.
- `showLineNumbers=false` disables line numbers for an individual block.

## Callouts

Markdown and MDX support GitHub-flavored alert callouts (via `remark-github-blockquote-alert`),
using the same `> [!TYPE]` blockquote syntax GitHub renders in READMEs and PRs:

```md
> [!NOTE]
> Useful information that readers should know, even when skimming.
```

Available types: `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`.
