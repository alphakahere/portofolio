import { TagList } from "./Tag";

type Props = { id: string; dates: string; role: string; text: string; stack: readonly string[] };

export default function TimelineItem({ id, dates, role, text, stack }: Props) {
	return (
		<li
			id={id}
			className="grid gap-3 border-t border-border py-6 md:grid-cols-[180px_1fr] md:gap-6"
		>
			<span className="font-mono text-[13px] leading-[26px] text-foreground-muted">{dates}</span>
			<div>
				<h2 className="text-xl font-semibold">{role}</h2>
				<p className="mb-3 mt-1.5 max-w-[620px] text-foreground-secondary">{text}</p>
				<TagList items={stack} />
			</div>
		</li>
	);
}
