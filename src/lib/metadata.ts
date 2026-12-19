import type { Metadata } from "next";
import { site, type Locale } from "@/data/site";

type Options = {
	locale: Locale;
	/** Path after the locale, e.g. "/about". */
	path: string;
	title: string;
	description: string;
	type?: "website" | "article";
};

/** Metadata for inner pages: "<title> · Alpha Diallo", canonical, hreflang and social cards. */
export function pageMetadata({ locale, path, title, description, type = "website" }: Options): Metadata {
	const fullTitle = `${title} · ${site.name}`;
	const url = (l: Locale) => `${site.url}/${l}${path}`;
	const image = "/images/profile.png";
	return {
		title: fullTitle,
		description,
		alternates: { canonical: url(locale), languages: { en: url("en"), fr: url("fr") } },
		openGraph: {
			type,
			locale: locale === "fr" ? "fr_FR" : "en_US",
			url: url(locale),
			title: fullTitle,
			description,
			siteName: site.name,
			images: [{ url: image, alt: site.author }],
		},
		twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
	};
}
