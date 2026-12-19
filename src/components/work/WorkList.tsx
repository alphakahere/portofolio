"use client";
import { useState } from "react";
import MiniMap from "@/components/map/MiniMap";
import ProjectRow, { type ProjectRowData } from "./ProjectRow";

type Props = { projects: ProjectRowData[]; mapLabel: string };

/** Project rows plus the map that highlights the hovered or focused one. */
export default function WorkList({ projects, mapLabel }: Props) {
	const [active, setActive] = useState(projects[0].slug);

	return (
		<div className="flex items-start gap-10">
			<div className="min-w-0 flex-1 border-b border-border">
				{projects.map((project) => (
					<ProjectRow
						key={project.slug}
						project={project}
						onActive={() => setActive(project.slug)}
					/>
				))}
			</div>
			<MiniMap active={active} label={mapLabel} />
		</div>
	);
}
