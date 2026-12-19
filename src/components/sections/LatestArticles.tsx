import { getLocale, getTranslations } from "next-intl/server";
import Section from "./Section";
import ArticleRow from "@/components/blog/ArticleRow";
import TextLink from "@/components/ui/TextLink";
import { getArticles } from "@/lib/blog";

const COUNT = 3;

export default async function LatestArticles() {
	const t = await getTranslations("blog");
	const locale = await getLocale();
	// The homepage must survive a CMS outage: the section is simply left out.
	const articles = await getArticles().catch((error) => {
		console.error(error);
		return [];
	});
	if (articles.length === 0) return null;

	return (
		<Section id="blog" title={t("title")}>
			<ul>
				{articles.slice(0, COUNT).map((article) => (
					<ArticleRow key={article.slug} article={article} headingLevel="h3" />
				))}
			</ul>
			<TextLink href={`/${locale}/blog`} className="mt-6">
				{t("all")}
			</TextLink>
		</Section>
	);
}
