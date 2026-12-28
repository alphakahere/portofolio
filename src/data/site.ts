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
	instagram: "https://www.instagram.com/alphakahere/",
	/** TODO: e.g. "/cv.pdf" (file in /public). The download button is hidden while `null`. */
	cv: null as string | null,
};

/** `false` hides the About page: no menu or footer link, and a 404 in production (still opens in `next dev`). */
export const aboutPublished: boolean = false;

const allNavItems = [
	{ key: "about", path: "/about" },
	{ key: "projects", path: "/work" },
	{ key: "experience", path: "/experience" },
	{ key: "blog", path: "/blog" },
	{ key: "contact", path: "#contact" },
] as const;

/** Header and footer navigation. `key` maps to `nav.<key>` in messages, `path` is appended to `/<locale>`. */
export const navItems = allNavItems.filter(({ key }) => key !== "about" || aboutPublished);
