import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ARTICLE_LOCALE, formatDate, type ArticleSummary } from "@/lib/blog";

type Props = {
	article: ArticleSummary;
	headingLevel: "h2" | "h3";
	/** Shown instead of the date (homepage), so old articles don't lead with their year. */
	topic?: string;
};

/** The whole row links to the article: meta line, title, excerpt; accent arrow on hover, like the project rows. */
export default function ArticleRow({ article, headingLevel: Heading, topic }: Props) {
	const t = useTranslations("blog");
	const locale = useLocale();

	return (
		<li>
			<Link
				href={`/${locale}/blog/${article.slug}`}
				className="group relative block rounded-md py-6 pr-8 transition-colors hover:bg-surface md:-mx-4 md:pl-4 md:pr-12"
			>
				<p className="font-mono text-xs text-foreground-muted">
					{topic ?? <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>}
					{" · "}
					{t("readingTime", { minutes: article.readingTime })}
					{locale !== ARTICLE_LOCALE && ` · ${t("inFrench")}`}
				</p>
				<div lang={ARTICLE_LOCALE} className="mt-2">
					<Heading className="text-xl font-semibold transition-colors group-hover:text-accent">
						{article.title}
					</Heading>
					<p className="mt-1.5 max-w-[720px] text-foreground-secondary">{article.excerpt}</p>
				</div>
				<span
					aria-hidden="true"
					className="absolute right-0 top-[54px] font-mono text-lg leading-none text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none md:right-4"
				>
					→
				</span>
			</Link>
		</li>
	);
}
