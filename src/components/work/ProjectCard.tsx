import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import ProjectLogo from "./ProjectLogo";
import { Badge, Tag } from "@/components/ui/Tag";
import { formatCoordinates, type Project } from "@/data/projects";
import type { Locale } from "@/data/site";

/** Projects page grid. The whole card links to the case study; footers line up across a row. */
export default function ProjectCard({ project }: { project: Project }) {
	const t = useTranslations("work");
	const locale = useLocale() as Locale;
	const tags = [...(project.clientWork ? [t("clientWork")] : []), ...project.rowStack];

	return (
		<Link
			href={`/${locale}/work/${project.slug}`}
			className="group flex h-full flex-col rounded-md bg-surface p-5 md:p-6"
		>
			<div className="flex items-start justify-between gap-4">
				<ProjectLogo project={project} />
				<Badge onSurface>{t(`status.${project.status ?? "unknown"}`)}</Badge>
			</div>
			<h2 className="mt-8 text-3xl font-semibold transition-colors group-hover:text-accent">{project.name}</h2>
			<p className="mt-2 text-foreground-secondary">{project.pitch[locale]}</p>
			<div className="mb-8 mt-5 flex flex-wrap gap-1.5">
				{tags.map((tag) => (
					<Tag key={tag}>{tag}</Tag>
				))}
			</div>
			<div className="mt-auto flex items-end justify-between gap-4">
				<p className="font-mono text-xs leading-[1.8] text-foreground-muted">
					{project.role[locale]}
					<br />
					{formatCoordinates(project.coordinates)} · {t(`places.${project.slug}`)}
				</p>
				<span
					aria-hidden="true"
					className="font-mono text-lg leading-none text-foreground-secondary transition-colors group-hover:text-accent"
				>
					→
				</span>
			</div>
		</Link>
	);
}
