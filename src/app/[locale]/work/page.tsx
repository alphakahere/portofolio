import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import ProjectRow from "@/components/work/ProjectRow";
import { projects } from "@/data/projects";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { locale: Locale } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "work" });
	return pageMetadata({
		locale,
		path: "/work",
		title: t("pageTitle"),
		description: t("metaDescription"),
	});
}

export default async function WorkPage({ params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("work");

	return (
		<PageShell title={t("pageTitle")}>
			{projects.map((project) => (
				<ProjectRow key={project.slug} project={project} headingLevel="h2" />
			))}
		</PageShell>
	);
}
