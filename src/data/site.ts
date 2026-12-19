export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
/** Used when `Accept-Language` matches none of the locales. */
export const defaultLocale: Locale = "fr";

export type Localized = Record<Locale, string>;

export const site = {
	url: "https://alphakahere.dev",
	name: "Alpha Diallo",
	author: "Alpha Amadou Diallo",
	email: "hello@alphakahere.dev",
	linkedin: "https://www.linkedin.com/in/alphakahere/",
	github: "https://github.com/alphakahere",
	x: "https://x.com/alphakahere",
	/** TODO: profile URL. `null` shows a dashed placeholder in the hero. */
	instagram: null as string | null,
	/** TODO: e.g. "/cv.pdf" (file in /public). The download button is hidden while `null`. */
	cv: null as string | null,
};

/** Header navigation. `key` maps to `nav.<key>` in messages, `path` is appended to `/<locale>`. */
export const navItems = [
	{ key: "about", path: "/about" },
	{ key: "services", path: "#services" },
	{ key: "projects", path: "#work" },
	{ key: "experience", path: "/experience" },
	{ key: "contact", path: "#contact" },
] as const;
