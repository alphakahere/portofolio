import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Articles are Markdown files in `content/blog/`, written in French. The file name is the slug.
 * They are read at build time, so publishing means committing and deploying.
 */
const ARTICLES_DIR = path.join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 180;

export const ARTICLE_LOCALE = "fr";

export interface ArticleSummary {
	slug: string;
	title: string;
	excerpt: string;
	/** YYYY-MM-DD */
	publishedAt: string;
	/** Minutes, code blocks excluded. */
	readingTime: number;
}

export interface Article extends ArticleSummary {
	tags: string[];
	source?: string;
	demo?: string;
	/** Social card image, under `public/`. */
	cover?: string;
	/** Markdown */
	body: string;
	/** The article published just before this one. */
	next?: ArticleSummary;
}

function getReadingTime(markdown: string): number {
	const text = markdown
		.replace(/^```[\s\S]*?^```/gm, "")
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[*`#=\\]/g, "");
	// Five characters per word
	return Math.max(1, Math.round(text.length / 5 / WORDS_PER_MINUTE));
}

function readArticle(file: string): Article {
	const { data, content } = matter(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
	const publishedAt = new Date(data.publishedAt);
	if (!data.title || Number.isNaN(publishedAt.getTime())) {
		throw new Error(`content/blog/${file}: "title" and a valid "publishedAt" are required`);
	}
	return {
		slug: file.replace(/\.md$/, ""),
		title: data.title,
		excerpt: data.excerpt ?? "",
		publishedAt: publishedAt.toISOString().slice(0, 10),
		readingTime: getReadingTime(content),
		tags: data.tags ?? [],
		source: data.source,
		demo: data.demo,
		cover: data.cover,
		body: content,
	};
}

/** Latest first. */
export function getArticles(): Article[] {
	return fs
		.readdirSync(ARTICLES_DIR)
		.filter((file) => file.endsWith(".md"))
		.map(readArticle)
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string): Article | null {
	const articles = getArticles();
	const index = articles.findIndex((article) => article.slug === slug);
	return index === -1 ? null : { ...articles[index], next: articles[index + 1] };
}

export function formatDate(date: string, locale: string): string {
	return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));
}

/** Display names of the tags readers can browse by. Other tags (web, reactserie…) stay out of the interface. */
const TAG_LABELS: Record<string, string> = {
	javascript: "JavaScript",
	react: "React",
	nextjs: "Next.js",
	sanity: "Sanity",
	laravel: "Laravel",
	reactrouter: "React Router",
	reacthookform: "React Hook Form",
	formik: "Formik",
	yup: "Yup",
};

export type BlogTag = { slug: string; label: string };

/** An article's browsable tags, in front matter order. */
export function getTags(tags: string[]): BlogTag[] {
	const slugs = Array.from(new Set(tags.map((tag) => tag.toLowerCase())));
	return slugs.filter((slug) => slug in TAG_LABELS).map((slug) => ({ slug, label: TAG_LABELS[slug] }));
}

/** Every browsable tag with its article count, most used first. */
export function getTagCounts(articles: Article[]): (BlogTag & { count: number })[] {
	const counts = new Map<string, BlogTag & { count: number }>();
	for (const article of articles) {
		for (const tag of getTags(article.tags)) {
			const entry = counts.get(tag.slug) ?? { ...tag, count: 0 };
			entry.count += 1;
			counts.set(tag.slug, entry);
		}
	}
	return Array.from(counts.values()).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** Most specific first: an article tagged both `react` and `javascript` is about React. */
const TOPICS: [tag: string, label: string][] = [
	["nextjs", "Next.js"],
	["laravel", "Laravel"],
	["react", "React"],
	["javascript", "JavaScript"],
];

/** Main topic of an article, from its tags, for the homepage rows. */
export function getTopic(tags: string[]): string | undefined {
	const lower = tags.map((tag) => tag.toLowerCase());
	return TOPICS.find(([tag]) => lower.includes(tag))?.[1];
}

export type ArticleHeading = { id: string; text: string; line: number };

/** "Étape 4 : les schémas" → "etape-4-les-schemas" */
function slugify(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/**
 * The article's sections (`##` and `###`, outside code blocks), for the contents list. `line` is the
 * heading's line in `body`, which ArticleBody uses to give the rendered heading the same `id`.
 */
export function getHeadings(body: string): ArticleHeading[] {
	const headings: ArticleHeading[] = [];
	const seen = new Map<string, number>();
	let fence: string | null = null;
	body.split("\n").forEach((raw, index) => {
		const fenceMatch = raw.match(/^\s*(```|~~~)/);
		if (fenceMatch) {
			fence = fence === null ? fenceMatch[1] : fence === fenceMatch[1] ? null : fence;
			return;
		}
		if (fence) return;
		const match = raw.match(/^#{2,3}\s+(.+?)\s*#*\s*$/);
		if (!match) return;
		const text = match[1]
			.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
			.replace(/(\*\*|__|==|`|\*|_)/g, "")
			.trim();
		const base = slugify(text) || "section";
		const count = (seen.get(base) ?? 0) + 1;
		seen.set(base, count);
		headings.push({ id: count === 1 ? base : `${base}-${count}`, text, line: index + 1 });
	});
	return headings;
}
