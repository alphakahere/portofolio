import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string };

export default function TextLink({ href, children, className = "" }: Props) {
	return (
		<Link
			href={href}
			className={`inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-accent transition-colors hover:text-accent-hover ${className}`}
		>
			{children} <span aria-hidden="true">→</span>
		</Link>
	);
}
