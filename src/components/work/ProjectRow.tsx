import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Badge, Tag } from "@/components/ui/Tag";
import { formatCoordinates, type Project } from "@/data/projects";
import type { Locale } from "@/data/site";

type Props = { project: Project; headingLevel: "h2" | "h3" };

/** The whole row links to the case study. Details sit under the pitch at `lg`, where the card narrows the list. */
export default function ProjectRow({ project, headingLevel: Heading }: Props) {
	const t = useTranslations("work");
	const locale = useLocale() as Locale;
	const tags = [...(project.clientWork ? [t("clientWork")] : []), ...project.rowStack];

	return (
		<Link
			href={`/${locale}/work/${project.slug}`}
			className="group grid items-start gap-4 rounded-md py-7 transition-colors hover:bg-surface md:grid-cols-[40px_1.3fr_1fr] md:-mx-4 md:gap-6 md:px-4 lg:grid-cols-[40px_1fr] xl:grid-cols-[40px_1.3fr_1fr]"
		>
			<span className="font-mono text-sm text-foreground-muted">{project.index}</span>
			<div>
				<Heading className="text-3xl font-semibold">{project.name}</Heading>
				<p className="mt-2 text-foreground-secondary">{project.pitch[locale]}</p>
				<p className="mt-3 font-mono text-xs text-foreground-muted">
					{formatCoordinates(project.coordinates)} · {t(`places.${project.slug}`)}
				</p>
			</div>
			<div className="lg:col-start-2 xl:col-start-auto">
				<div className="flex flex-wrap gap-1.5">
					<Badge>{t(`status.${project.status ?? "unknown"}`)}</Badge>
					{tags.map((tag) => (
						<Tag key={tag}>{tag}</Tag>
					))}
				</div>
				<div className="mt-3 flex items-center justify-between gap-4">
					<p className="font-mono text-xs text-foreground-muted">{project.role[locale]}</p>
					<span
						aria-hidden="true"
						className="font-mono text-lg leading-none text-foreground-secondary transition-colors group-hover:text-accent"
					>
						→
					</span>
				</div>
			</div>
		</Link>
	);
}
