# markadrake.com

Astro website for Mark Drake's personal website.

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
