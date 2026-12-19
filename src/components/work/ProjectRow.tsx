import Link from "next/link";
import { Badge, Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";

/** Display strings, already translated. */
export type ProjectRowData = {
	slug: Project["slug"];
	href: string;
	index: string;
	name: string;
	pitch: string;
	place: string;
	status: string;
	tags: string[];
	role: string;
};

type Props = { project: ProjectRowData; onActive: () => void };

export default function ProjectRow({ project, onActive }: Props) {
	return (
		<Link
			href={project.href}
			onMouseEnter={onActive}
			onFocus={onActive}
			className="group grid items-start gap-4 border-t border-border py-7 transition-colors hover:bg-surface md:grid-cols-[56px_1.3fr_1fr] md:gap-6 md:px-4"
		>
			<span className="font-mono text-sm text-foreground-muted">{project.index}</span>
			<div>
				<h3 className="text-3xl font-semibold">{project.name}</h3>
				<p className="mt-2 text-foreground-secondary">{project.pitch}</p>
				<p className="mt-3 font-mono text-xs text-foreground-muted">{project.place}</p>
			</div>
			<div>
				<div className="flex flex-wrap gap-1.5">
					<Badge>{project.status}</Badge>
					{project.tags.map((tag) => (
						<Tag key={tag}>{tag}</Tag>
					))}
				</div>
				<div className="mt-3 flex items-center justify-between gap-4">
					<p className="font-mono text-xs text-foreground-muted">{project.role}</p>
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
