import type { ComponentProps } from "react";
import type { PortableText } from "@portabletext/react";

/**
 * Articles live in Sanity (public dataset, no key). They are written in French.
 * Pages are static and refreshed at most once an hour, so new posts need no deploy.
 */
const PROJECT_ID = "g3qciuuu";
const DATASET = "production";
const REVALIDATE_SECONDS = 3600;

export const ARTICLE_LOCALE = "fr";

export interface ArticleSummary {
	slug: string;
	title: string;
	excerpt: string;
	publishedAt: string;
	/** Minutes, at 180 words per minute. */
	readingTime: number;
}

export interface Article extends ArticleSummary {
	tags: string[] | null;
	source: string | null;
	demo: string | null;
	cover: string | null;
	body: ComponentProps<typeof PortableText>["value"];
	/** The article published just before this one. */
	next: { slug: string; title: string } | null;
}

const PUBLISHED = `_type == "post" && isPublished == true && defined(slug.current) && publishedAt <= now()`;
const SUMMARY = `
	"slug": slug.current,
	title,
	"excerpt": coalesce(except, ""),
	publishedAt,
	"readingTime": math::max([1, round(length(pt::text(body)) / 5 / 180)])`;

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
	const search = new URLSearchParams({ query: groq });
	for (const [name, value] of Object.entries(params)) search.set(`$${name}`, JSON.stringify(value));
	const response = await fetch(
		`https://${PROJECT_ID}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}?${search}`,
		{ next: { revalidate: REVALIDATE_SECONDS } }
	);
	if (!response.ok) throw new Error(`Sanity query failed: ${response.status}`);
	return (await response.json()).result;
}

export function getArticles(): Promise<ArticleSummary[]> {
	return query(`*[${PUBLISHED}] | order(publishedAt desc) {${SUMMARY}}`);
}

export function getArticle(slug: string): Promise<Article | null> {
	return query(
		`*[${PUBLISHED} && slug.current == $slug][0] {${SUMMARY},
			"tags": tags[]->title, source, demo, body,
			"cover": mainImage.asset->url,
			"next": *[${PUBLISHED} && publishedAt < ^.publishedAt] | order(publishedAt desc)[0] {
				"slug": slug.current, title
			}
		}`,
		{ slug }
	);
}

/** "image-<id>-1200x650-png" → URL and intrinsic size. */
export function parseImageRef(ref: string) {
	const match = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(ref);
	if (!match) return null;
	const [, id, width, height, format] = match;
	return {
		src: `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${id}-${width}x${height}.${format}`,
		width: Number(width),
		height: Number(height),
	};
}

export function formatDate(date: string, locale: string): string {
	return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));
}
