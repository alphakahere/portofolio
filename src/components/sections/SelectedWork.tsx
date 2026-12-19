import { useLocale, useTranslations } from "next-intl";
import Section from "./Section";
import WorkList from "@/components/work/WorkList";
import { formatCoordinates, projects } from "@/data/projects";
import type { Locale } from "@/data/site";

export default function SelectedWork() {
	const t = useTranslations("work");
	const locale = useLocale() as Locale;

	return (
		<Section
			id="work"
			title={t("title")}
			aside={`${projects[0].index} – ${projects[projects.length - 1].index}`}
		>
			<WorkList
				mapLabel={t("region")}
				projects={projects.map((project) => ({
					slug: project.slug,
					href: `/${locale}/work/${project.slug}`,
					index: project.index,
					name: project.name,
					pitch: project.pitch[locale],
					place: `${formatCoordinates(project.coordinates)} · ${t(`places.${project.slug}`)}`,
					status: t(`status.${project.status ?? "unknown"}`),
					tags: [...(project.clientWork ? [t("clientWork")] : []), ...project.rowStack],
					role: project.role[locale],
				}))}
			/>
		</Section>
	);
}
