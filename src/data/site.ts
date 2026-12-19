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
	/** TODO: e.g. "https://wa.me/221XXXXXXXXX". `null` shows a visible placeholder. */
	whatsapp: null as string | null,
};

/** Header navigation. `key` maps to `nav.<key>` in messages, `hash` to a homepage section. */
export const navItems = [
	{ key: "projects", hash: "work" },
	{ key: "services", hash: "services" },
	{ key: "experience", hash: "experience" },
	{ key: "about", hash: "about" },
	{ key: "contact", hash: "contact" },
] as const;
