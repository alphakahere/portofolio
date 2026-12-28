import Link from "next/link";
import type { ReactNode } from "react";
import { TagList } from "./Tag";

type Props = {
	id: string;
	dates: string;
	/** City or remote, under the dates. */
	place?: string;
	role: string;
	text: ReactNode;
	/** Shown between the text and the tags (e.g. promotions within the job). */
	extra?: ReactNode;
	stack: readonly string[];
	/** Detail page: the role becomes a link to it. */
	href?: string;
	moreLabel?: string;
};

export default function TimelineItem({ id, dates, place, role, text, extra, stack, href, moreLabel }: Props) {
	return (
		<li
			id={id}
			className="grid gap-3 border-t border-border py-6 md:grid-cols-[180px_1fr] md:gap-6"
		>
			<div className="font-mono text-[13px] leading-[26px] text-foreground-muted">
				<p>{dates}</p>
				{place && <p>{place}</p>}
			</div>
			<div>
				<h2 className="text-xl font-semibold">
					{href ? (
						<Link href={href} className="transition-colors duration-200 hover:text-accent">
							{role}
						</Link>
					) : (
						role
					)}
				</h2>
				<p className="mb-3 mt-1.5 max-w-[620px] whitespace-pre-line text-foreground-secondary">{text}</p>
				{extra && <div className="mb-4">{extra}</div>}
				<TagList items={stack} />
				{href && moreLabel && (
					<Link
						href={href}
						aria-hidden="true"
						tabIndex={-1}
						className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
					>
						{moreLabel} <span aria-hidden="true">→</span>
					</Link>
				)}
			</div>
		</li>
	);
}
