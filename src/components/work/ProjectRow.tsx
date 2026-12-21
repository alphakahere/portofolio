import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import ProjectLogo from "./ProjectLogo";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";
import type { Locale } from "@/data/site";

/** The whole row links to the case study: logo and name, pitch, then tags. */
export default function ProjectRow({ project }: { project: Project }) {
	const t = useTranslations("work");
	const locale = useLocale() as Locale;
	const tags = [...(project.clientWork ? [t("clientWork")] : []), ...project.rowStack];

	return (
		<Link
			href={`/${locale}/work/${project.slug}`}
			className="group relative grid items-start gap-4 rounded-md py-7 pr-8 transition-colors hover:bg-surface md:-mx-4 md:pl-4 md:pr-12"
		>
			<div>
				<div className="flex items-center gap-4">
					<ProjectLogo project={project} />
					<h3 className="min-w-0 text-3xl font-semibold">{project.name}</h3>
				</div>
				<p className="mt-4 text-foreground-secondary">{project.pitch[locale]}</p>
			</div>
			<div className="flex flex-wrap gap-1.5">
				{tags.map((tag) => (
					<Tag key={tag}>{tag}</Tag>
				))}
			</div>
			{/* Level with the logo and name, on the right edge of the row. */}
			<span
				aria-hidden="true"
				className="absolute right-0 top-7 flex h-12 items-center md:right-4 font-mono text-lg leading-none text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
			>
				→
			</span>
		</Link>
	);
}
