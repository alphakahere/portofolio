"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { links: { key: string; href: string; label: string }[]; navLabel: string };

/** Centered desktop menu. The current page is filled; homepage anchors never are. */
export default function NavPill({ links, navLabel }: Props) {
	const pathname = usePathname();

	return (
		<nav aria-label={navLabel} className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
			<ul className="flex items-center rounded-pill border border-border bg-surface/60 px-1">
				{links.map(({ key, href, label }) => {
					const current = pathname === href || pathname.startsWith(`${href}/`);
					return (
						<li key={key}>
							<Link
								href={href}
								aria-current={current ? "page" : undefined}
								className={`group inline-flex h-11 items-center rounded-pill text-sm transition-colors duration-200 hover:text-foreground ${
									current ? "text-foreground" : "text-foreground-secondary"
								}`}
							>
								<span
									className={`rounded-pill px-4 py-1.5 transition-colors duration-200 group-hover:bg-border ${
										current ? "bg-border" : ""
									}`}
								>
									{label}
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
