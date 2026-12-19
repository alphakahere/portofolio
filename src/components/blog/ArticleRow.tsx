import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ARTICLE_LOCALE, formatDate, type ArticleSummary } from "@/lib/blog";

type Props = { article: ArticleSummary; headingLevel: "h2" | "h3" };

export default function ArticleRow({ article, headingLevel: Heading }: Props) {
	const t = useTranslations("blog");
	const locale = useLocale();

	return (
		<li>
			<Link
				href={`/${locale}/blog/${article.slug}`}
				className="group grid gap-2 rounded-md py-6 transition-colors hover:bg-surface md:-mx-4 md:grid-cols-[180px_1fr_auto] md:gap-6 md:px-4"
			>
				<p className="font-mono text-xs leading-[26px] text-foreground-muted">
					<time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
					<span className="md:block">
						<span className="md:hidden"> · </span>
						{t("readingTime", { minutes: article.readingTime })}
						{locale !== ARTICLE_LOCALE && ` · ${t("inFrench")}`}
					</span>
				</p>
				<div lang={ARTICLE_LOCALE}>
					<Heading className="text-xl font-semibold">{article.title}</Heading>
					<p className="mt-1.5 max-w-[720px] text-foreground-secondary">{article.excerpt}</p>
				</div>
				<span
					aria-hidden="true"
					className="hidden font-mono text-lg leading-[26px] text-foreground-secondary transition-colors group-hover:text-accent md:block"
				>
					→
				</span>
			</Link>
		</li>
	);
}
