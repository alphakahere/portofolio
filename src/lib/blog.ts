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
