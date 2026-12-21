import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import ProjectLogo from "./ProjectLogo";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";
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
			<div className="flex items-center gap-4">
				<ProjectLogo project={project} />
				<h2 className="min-w-0 flex-1 text-3xl font-semibold transition-colors group-hover:text-accent">
					{project.name}
				</h2>
				<span aria-hidden="true" className="shrink-0 font-mono text-lg leading-none text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
					→
				</span>
			</div>
			<p className="mt-4 text-foreground-secondary">{project.pitch[locale]}</p>
			<div className="mt-5 flex flex-wrap gap-1.5">
				{tags.map((tag) => (
					<Tag key={tag}>{tag}</Tag>
				))}
			</div>
		</Link>
	);
}
