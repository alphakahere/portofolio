import type { Config } from "tailwindcss";

// Colors are semantic tokens backed by CSS variables (see src/app/globals.css).
// Values are space-separated RGB channels so Tailwind opacity modifiers work.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
	darkMode: "class",
	content: [
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		borderRadius: {
			none: "0",
			sm: "8px", // buttons, inputs
			md: "12px", // containers
			pill: "999px",
		},
		// Type scale from docs/DESIGN_SYSTEM.md §3
		fontSize: {
			xs: ["12px", { lineHeight: "1.4" }],
			sm: ["14px", { lineHeight: "1.6" }],
			base: ["16px", { lineHeight: "1.6" }],
			lg: ["18px", { lineHeight: "1.6" }],
			xl: ["20px", { lineHeight: "1.3", letterSpacing: "-0.02em" }],
			"2xl": ["24px", { lineHeight: "1.3", letterSpacing: "-0.02em" }],
			"3xl": ["32px", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
			"4xl": ["40px", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
			"5xl": ["48px", { lineHeight: "1", letterSpacing: "-0.03em" }],
			"6xl": ["72px", { lineHeight: "1.02", letterSpacing: "-0.045em" }],
			"7xl": ["88px", { lineHeight: "1.02", letterSpacing: "-0.045em" }],
		},
		extend: {
			colors: {
				background: token("background"),
				foreground: {
					DEFAULT: token("foreground"),
					secondary: token("foreground-secondary"),
					muted: token("foreground-muted"),
				},
				surface: {
					DEFAULT: token("surface"),
					elevated: token("surface-elevated"),
				},
				border: token("border"),
				accent: {
					DEFAULT: token("accent"),
					hover: token("accent-hover"),
					subtle: "rgb(var(--accent-subtle))", // carries its own alpha
					solid: token("accent-solid"),
					"solid-hover": token("accent-solid-hover"),
				},
				"on-accent": token("on-accent"),
			},
			fontFamily: {
				sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
				mono: ["var(--font-geist-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
			},
			maxWidth: {
				page: "1280px",
			},
		},
	},
	plugins: [],
};
export default config;
