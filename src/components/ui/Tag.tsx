import Link from "next/link";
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

/** Tags that open a filtered list. The link is 44px high; the pill inside keeps the Tag look. */
export function TagLinkList({ items }: { items: readonly { label: string; href: string }[] }) {
	return (
		<ul className="flex flex-wrap gap-x-1.5">
			{items.map(({ label, href }) => (
				<li key={href}>
					<Link href={href} className="group/tag inline-flex min-h-[44px] items-center">
						<span
							className={`${base} border border-border text-foreground-secondary transition-colors group-hover/tag:border-foreground-muted group-hover/tag:text-foreground`}
						>
							{label}
						</span>
					</Link>
				</li>
			))}
		</ul>
	);
}
