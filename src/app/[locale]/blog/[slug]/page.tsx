import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import ArticleBody from "@/components/blog/ArticleBody";
import { TagLinkList } from "@/components/ui/Tag";
import type { Locale } from "@/data/site";
import { ARTICLE_LOCALE, formatDate, getArticle, getArticles, getHeadings, getTags } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { locale: Locale; slug: string } };

// Articles are read at build time: any other slug is a 404
export const dynamicParams = false;

export function generateStaticParams() {
	return getArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params: { locale, slug } }: Props): Promise<Metadata> {
	const article = getArticle(slug);
	if (!article) return {};
	return pageMetadata({
		locale,
		path: `/blog/${slug}`,
		title: article.title,
		description: article.excerpt,
		type: "article",
		image: article.cover,
		onlyLocale: ARTICLE_LOCALE,
	});
}

export default async function ArticlePage({ params: { locale, slug } }: Props) {
	unstable_setRequestLocale(locale);
	const article = getArticle(slug);
	if (!article) notFound();
	const t = await getTranslations("blog");

	const links = [
		{ label: t("source"), href: article.source },
		{ label: t("demo"), href: article.demo },
	].filter((link): link is { label: string; href: string } => Boolean(link.href));
	const headings = getHeadings(article.body);
	const tags = getTags(article.tags).map(({ slug, label }) => ({ label, href: `/${locale}/blog?tag=${slug}` }));

	return (
		<article>
			<header className="page-container pt-10 md:pt-16">
				<Link
					href={`/${locale}/blog`}
					className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-foreground-muted transition-colors hover:text-foreground"
				>
					<span aria-hidden="true">←</span> {t("all")}
				</Link>
				<h1
					lang={ARTICLE_LOCALE}
					className="mt-6 max-w-[920px] break-words text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-5xl md:leading-[1.1]"
				>
					{article.title}
				</h1>
			</header>

			<div className="page-container grid gap-10 pb-16 pt-10 md:pb-[88px] lg:grid-cols-[minmax(0,720px)_220px] lg:justify-between lg:gap-16 lg:pt-14">
				{/* Meta column: first on small screens, right of the text from `lg`, where it stays in view. */}
				<div className="space-y-5 lg:sticky lg:top-24 lg:order-last lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
					{headings.length >= 2 && (
						<nav aria-labelledby="toc-title" className="border-b border-border pb-5">
							<p id="toc-title" className="eyebrow mb-2">
								{t("toc")}
							</p>
							<ol lang={ARTICLE_LOCALE}>
								{headings.map(({ id, text }) => (
									<li key={id}>
										<a
											href={`#${id}`}
											className="flex min-h-[44px] items-center py-1.5 text-sm text-foreground-secondary transition-colors hover:text-foreground"
										>
											{text}
										</a>
									</li>
								))}
							</ol>
						</nav>
					)}
					<p className="font-mono text-xs leading-[1.8] text-foreground-muted">
						<time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
						<br />
						{t("readingTime", { minutes: article.readingTime })}
					</p>
					{locale !== ARTICLE_LOCALE && (
						<p className="text-sm text-foreground-secondary">{t("frenchNotice")}</p>
					)}
					{tags.length > 0 && <TagLinkList items={tags} />}
					{links.length > 0 && (
						<ul className="flex flex-wrap gap-x-6 text-sm">
							{links.map(({ label, href }) => (
								<li key={label}>
									<a
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex min-h-[44px] items-center text-accent transition-colors hover:text-accent-hover"
									>
										{label} <span aria-hidden="true">&nbsp;→</span>
									</a>
								</li>
							))}
						</ul>
					)}
				</div>
				<div
					lang={ARTICLE_LOCALE}
					className="min-w-0 break-words text-base leading-[1.75] text-foreground-secondary [&>:first-child]:mt-0"
				>
					<ArticleBody body={article.body} locale={locale} headings={headings} />
				</div>
			</div>

			{article.next && (
				<Link
					href={`/${locale}/blog/${article.next.slug}`}
					className="group block transition-colors hover:bg-surface"
				>
					<div className="page-container flex items-end justify-between gap-6 py-12 md:py-16">
						<div>
							<p className="eyebrow mb-3">{t("next")}</p>
							<p lang={ARTICLE_LOCALE} className="text-2xl font-semibold md:text-3xl">
								{article.next.title}
							</p>
						</div>
						<span
							aria-hidden="true"
							className="font-mono text-3xl text-foreground-secondary transition-colors group-hover:text-accent"
						>
							→
						</span>
					</div>
				</Link>
			)}
		</article>
	);
}
