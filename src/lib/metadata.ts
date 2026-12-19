import type { Metadata } from "next";
import { site, type Locale } from "@/data/site";

type Options = {
	locale: Locale;
	/** Path after the locale, e.g. "/about". */
	path: string;
	title: string;
	description: string;
	type?: "website" | "article";
	/** Social card image. Defaults to the portrait. */
	image?: string;
	/** For content that exists in one language: both URLs point search engines to that one. */
	onlyLocale?: Locale;
};

/** Metadata for inner pages: "<title> · Alpha Diallo", canonical, hreflang and social cards. */
export function pageMetadata({
	locale,
	path,
	title,
	description,
	type = "website",
	image = "/images/profile.png",
	onlyLocale,
}: Options): Metadata {
	const fullTitle = `${title} · ${site.name}`;
	const url = (l: Locale) => `${site.url}/${l}${path}`;
	return {
		title: fullTitle,
		description,
		alternates: onlyLocale
			? { canonical: url(onlyLocale) }
			: { canonical: url(locale), languages: { en: url("en"), fr: url("fr") } },
		openGraph: {
			type,
			locale: locale === "fr" ? "fr_FR" : "en_US",
			url: url(locale),
			title: fullTitle,
			description,
			siteName: site.name,
			images: [{ url: image, alt: onlyLocale ? title : site.author }],
		},
		twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
	};
}
