"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import FilterPills from "@/components/ui/FilterPills";

type ListProps = {
	/** Accessible name of the filter group. */
	label: string;
	/** The first filter shows every article. */
	filters: { key: string; label: string; count: number }[];
	/** ArticleRows (each one an `li`) rendered on the server, with the tag slugs of each article. */
	items: { slug: string; tags: string[]; row: ReactNode }[];
	active: string;
	onChange?: (key: string) => void;
};

/** Filter pills and the article rows they select. Also the static fallback, before the URL is read. */
export function ArticleList({ label, filters, items, active, onChange = () => {} }: ListProps) {
	const all = filters[0].key;
	return (
		<>
			<FilterPills label={label} filters={filters} active={active} onChange={onChange} className="mb-8" />
			<ul>
				{items
					.filter(({ tags }) => active === all || tags.includes(active))
					.map(({ slug, row }) => (
						<Fragment key={slug}>{row}</Fragment>
					))}
			</ul>
		</>
	);
}

/** Keeps the active tag in `?tag=`, so article tags can link to a filtered list. */
export default function ArticleFilter(props: Omit<ListProps, "active" | "onChange">) {
	const router = useRouter();
	const pathname = usePathname();
	const tag = useSearchParams().get("tag");
	const all = props.filters[0].key;
	const active = props.filters.some(({ key }) => key === tag) ? (tag as string) : all;

	return (
		<ArticleList
			{...props}
			active={active}
			onChange={(key) => router.replace(key === all ? pathname : `${pathname}?tag=${key}`, { scroll: false })}
		/>
	);
}
