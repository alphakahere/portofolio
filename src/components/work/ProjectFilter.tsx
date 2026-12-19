"use client";
import { useState, type ReactNode } from "react";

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
			<div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
				{filters.map((filter) => {
					const pressed = filter.key === active.key;
					return (
						<button
							key={filter.key}
							type="button"
							aria-pressed={pressed}
							onClick={() => setActive(filter)}
							className={`inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border px-4 text-sm transition-colors duration-200 hover:text-foreground ${
								pressed ? "bg-border text-foreground" : "text-foreground-secondary"
							}`}
						>
							{filter.label}
							<span className="font-mono text-xs">{filter.slugs.length}</span>
						</button>
					);
				})}
			</div>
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
