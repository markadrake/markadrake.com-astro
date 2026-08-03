<script lang="ts">
	export let author: string | undefined = undefined;
</script>

<blockquote class="blockquote">
	<span class="quotation-mark" aria-hidden="true">“</span>
	<div class="quote">
		<slot />
	</div>
	{#if author}
		<footer>— <cite>{author}</cite></footer>
	{/if}
</blockquote>

<style>
	.blockquote {
		margin: var(--margin) 0 calc(var(--margin) + 1rem);
		padding: 0 10ch 0 0;
		border: 0;
		color: var(--foreground);
		opacity: 1;
	}

	.quotation-mark {
		display: block;
		height: 3.5rem;
		margin-left: -8px;
		font-size: 8.25rem;
		font-weight: 800;
		line-height: 1;
	}

	.quote :global(p) {
		margin: 0;
		font-size: clamp(1.65rem, 5vw, 2.35rem);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.035em;
	}

	footer {
		margin-top: 1rem;
		font-size: var(--font-size-small);
		line-height: var(--line-height-small);
	}

	cite {
		font-style: normal;
	}
</style>
