"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type Props = {
	links: { key: string; href: string; label: string }[];
	navLabel: string;
	openLabel: string;
	closeLabel: string;
};

export default function MobileMenu({ links, navLabel, openLabel, closeLabel }: Props) {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<div className="lg:hidden">
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? closeLabel : openLabel}
				className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-border text-foreground-secondary transition-colors hover:text-foreground"
			>
				{open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
			</button>

			{open && (
				<nav
					id="mobile-menu"
					aria-label={navLabel}
					className="absolute inset-x-0 top-full border-b border-border bg-background"
				>
					<ul className="page-container py-2">
						{links.map(({ key, href, label }) => (
							<li key={key} className="border-b border-border last:border-0">
								<Link
									href={href}
									onClick={() => setOpen(false)}
									className="block py-4 text-xl font-semibold text-foreground"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			)}
		</div>
	);
}
