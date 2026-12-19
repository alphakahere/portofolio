import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectFilter from "@/components/work/ProjectFilter";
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

	const groups = {
		all: projects,
		own: projects.filter((project) => !project.clientWork),
		client: projects.filter((project) => project.clientWork),
	};
	const filters = (["all", "own", "client"] as const).map((key) => ({
		key,
		label: t(`filters.${key}`),
		slugs: groups[key].map(({ slug }) => slug),
	}));

	return (
		<PageShell title={t("pageTitle")} intro={t("intro")}>
			<ProjectFilter
				label={t("filters.label")}
				filters={filters}
				items={projects.map((project) => ({
					slug: project.slug,
					card: <ProjectCard project={project} />,
				}))}
			/>
		</PageShell>
	);
}
