import { defineEcConfig } from "astro-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";

export default defineEcConfig({
	plugins: [pluginLineNumbers()],
	styleOverrides: {
		// The default line numbers are too faint to read comfortably.
		lineNumbers: {
			foreground: "var(--foreground-muted)",
			highlightForeground: "var(--foreground)"
		}
	}
});
