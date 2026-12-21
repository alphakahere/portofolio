import Link from "next/link";
import { TagList } from "./Tag";

type Props = {
	id: string;
	dates: string;
	role: string;
	text: string;
	stack: readonly string[];
	/** Detail page: the role becomes a link to it. */
	href?: string;
	moreLabel?: string;
};

export default function TimelineItem({ id, dates, role, text, stack, href, moreLabel }: Props) {
	return (
		<li
			id={id}
			className="grid gap-3 border-t border-border py-6 md:grid-cols-[180px_1fr] md:gap-6"
		>
			<span className="font-mono text-[13px] leading-[26px] text-foreground-muted">{dates}</span>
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
				<p className="mb-3 mt-1.5 max-w-[620px] text-foreground-secondary">{text}</p>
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
