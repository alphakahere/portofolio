"use client";
import { useState, type ReactNode } from "react";
import FilterPills from "@/components/ui/FilterPills";

const ALL = "all";

type Props = {
	/** Accessible name of the filter group. */
	label: string;
	allLabel: string;
	groups: { key: string; label: string; count: number }[];
	/** Chip contents rendered on the server. */
	items: { name: string; group: string; chip: ReactNode }[];
};

/** Dims the chips outside the active group instead of removing them, so the page never jumps. */
export default function TechFilter({ label, allLabel, groups, items }: Props) {
	const [active, setActive] = useState(ALL);

	return (
		<>
			<FilterPills
				label={label}
				filters={[{ key: ALL, label: allLabel, count: items.length }, ...groups]}
				active={active}
				onChange={setActive}
				className="mb-8"
			/>
			<ul className="flex flex-wrap gap-2.5">
				{items.map(({ name, group, chip }) => {
					const dimmed = active !== ALL && group !== active;
					return (
						<li
							key={name}
							aria-hidden={dimmed || undefined}
							className={`inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-surface px-3 text-sm font-medium transition-opacity duration-200 ${
								dimmed ? "opacity-25" : ""
							}`}
						>
							{chip}
						</li>
					);
				})}
			</ul>
		</>
	);
}
