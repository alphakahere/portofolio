import type { ReactNode } from "react";

const base = "inline-block whitespace-nowrap rounded-pill px-2.5 py-1 font-mono text-xs";

export function Tag({ children }: { children: ReactNode }) {
	return (
		<span className={`${base} border border-border text-foreground-secondary`}>{children}</span>
	);
}

/** Project status. On `surface` (always, or inside a hovered `group`) the text shifts to keep 4.5:1. */
export function Badge({ children, onSurface }: { children: ReactNode; onSurface?: boolean }) {
	return (
		<span
			className={`${base} border border-transparent bg-accent-subtle ${
				onSurface ? "text-accent-hover" : "text-accent group-hover:text-accent-hover"
			}`}
		>
			{children}
		</span>
	);
}

export function TagList({ items }: { items: readonly string[] }) {
	return (
		<ul className="flex flex-wrap gap-1.5">
			{items.map((item) => (
				<li key={item}>
					<Tag>{item}</Tag>
				</li>
			))}
		</ul>
	);
}
