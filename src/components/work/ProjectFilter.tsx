"use client";
import { useState, type ReactNode } from "react";
import FilterPills from "@/components/ui/FilterPills";

type Props = {
	/** Accessible name of the filter group. */
	label: string;
	/** The first filter is active by default. `slugs` are the projects it shows. */
	filters: { key: string; label: string; slugs: string[] }[];
	/** Cards rendered on the server. */
	items: { slug: string; card: ReactNode }[];
};

export default function ProjectFilter({ label, filters, items }: Props) {
	const [active, setActive] = useState(filters[0]);

	return (
		<>
			<FilterPills
				label={label}
				filters={filters.map(({ key, label, slugs }) => ({ key, label, count: slugs.length }))}
				active={active.key}
				onChange={(key) => setActive(filters.find((filter) => filter.key === key) ?? filters[0])}
				className="mb-8"
			/>
			<ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
				{items
					.filter(({ slug }) => active.slugs.includes(slug))
					.map(({ slug, card }) => (
						<li key={slug}>{card}</li>
					))}
			</ul>
		</>
	);
}
