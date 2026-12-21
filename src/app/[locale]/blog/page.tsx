import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import ArticleFilter, { ArticleList } from "@/components/blog/ArticleFilter";
import ArticleRow from "@/components/blog/ArticleRow";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/data/site";
import { getArticles, getTagCounts, getTags } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { locale: Locale } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "blog" });
	return pageMetadata({
		locale,
		path: "/blog",
		title: t("title"),
		description: t("metaDescription"),
	});
}

export default async function BlogPage({ params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("blog");
	const articles = getArticles();
	const list = {
		label: t("filterLabel"),
		filters: [
			{ key: "all", label: t("allTags"), count: articles.length },
			...getTagCounts(articles).map(({ slug, label, count }) => ({ key: slug, label, count })),
		],
		items: articles.map((article) => ({
			slug: article.slug,
			tags: getTags(article.tags).map(({ slug }) => slug),
			row: <ArticleRow article={article} headingLevel="h2" />,
		})),
	};

	return (
		<PageShell title={t("title")} intro={t("intro")}>
			{/* `?tag=` is read in the browser; the static page shows every article until then. */}
			<Suspense fallback={<ArticleList {...list} active="all" />}>
				<ArticleFilter {...list} />
			</Suspense>
		</PageShell>
	);
}
