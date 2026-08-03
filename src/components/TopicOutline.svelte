<script lang="ts">
	import { onMount } from "svelte";

	type Heading = {
		slug: string;
		text: string;
	};

	export let headings: Heading[] = [];

	let activeId = headings[0]?.slug ?? "";

	onMount(() => {
		const sections = headings
			.map(({ slug }) => document.getElementById(slug))
			.filter((section): section is HTMLElement => section !== null);
		let frame = 0;

		const updateActiveSection = () => {
			frame = 0;
			let currentId = sections[0]?.id ?? "";

			for (const section of sections) {
				if (section.getBoundingClientRect().top > 144) break;
				currentId = section.id;
			}

			activeId = currentId;
		};

		const requestUpdate = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(updateActiveSection);
		};

		updateActiveSection();
		window.addEventListener("scroll", requestUpdate, { passive: true });
		window.addEventListener("resize", requestUpdate);

		return () => {
			window.removeEventListener("scroll", requestUpdate);
			window.removeEventListener("resize", requestUpdate);
			if (frame) window.cancelAnimationFrame(frame);
		};
	});

	function scrollToHeading(event: MouseEvent, slug: string) {
		event.preventDefault();
		const section = document.getElementById(slug);
		if (!section) return;

		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		section.scrollIntoView({
			behavior: reduceMotion ? "auto" : "smooth",
			block: "start"
		});
		window.history.pushState(null, "", `#${slug}`);
	}
</script>

<nav class="topic-outline" aria-label="On this page">
	<p class="label">On this page</p>
	<ol>
		{#each headings as heading}
			<li>
				<a
				href={`#${heading.slug}`}
				class:active={activeId === heading.slug}
				aria-current={activeId === heading.slug ? "location" : undefined}
				on:click={(event) => scrollToHeading(event, heading.slug)}
				>
					{heading.text}
				</a>
			</li>
		{/each}
	</ol>
</nav>

<style>
	.topic-outline {
		position: sticky;
		top: 6rem;
		font-size: var(--font-size-small);
		line-height: var(--line-height-small);
	}

	.label {
		margin: 0 0 0.75rem;
		font-size: inherit;
		font-weight: 700;
		line-height: inherit;
	}

	ol {
		margin: 0;
		padding: 0;
		border-left: 1px solid var(--borders);
		list-style: none;
	}

	li {
		margin: 0;
		font-size: var(--font-size-small);
		line-height: var(--line-height-small);
	}

	a {
		display: block;
		margin-left: -1px;
		padding: 0.35rem 0 0.35rem 0.75rem;
		border-left: 2px solid transparent;
		color: color-mix(in srgb, var(--foreground) 62%, transparent);
		text-decoration: none;
		transition: border-color 150ms ease, color 150ms ease;
	}

	a:hover,
	a:focus-visible,
	a.active {
		border-left-color: var(--tag-color);
		color: var(--tag-color);
	}

	a:focus-visible {
		outline: 2px solid var(--foreground-link);
		outline-offset: 2px;
	}
</style>
