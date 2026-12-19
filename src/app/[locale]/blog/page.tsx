import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import ArticleRow from "@/components/blog/ArticleRow";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/data/site";
import { getArticles } from "@/lib/blog";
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

	return (
		<PageShell title={t("title")} intro={t("intro")}>
			<ul>
				{articles.map((article) => (
					<ArticleRow key={article.slug} article={article} headingLevel="h2" />
				))}
			</ul>
		</PageShell>
	);
}
