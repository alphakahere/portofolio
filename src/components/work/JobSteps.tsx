type Props = {
	steps: readonly { title: string; period: string }[];
	/** Smaller, for the Experience page timeline. */
	compact?: boolean;
};

/** Promotions within one job, oldest first: a thin vertical line with a dot per step, the latest in accent. */
export default function JobSteps({ steps, compact = false }: Props) {
	return (
		<ol className="ml-[4px] border-l border-border">
			{steps.map(({ title, period }, i) => (
				<li key={title} className={`relative pl-5 ${compact ? "pb-3" : "pb-6"} last:pb-0`}>
					<span
						aria-hidden="true"
						className={`absolute -left-[5px] ${compact ? "top-[8px]" : "top-[9px]"} h-[9px] w-[9px] rounded-pill ${
							i === steps.length - 1 ? "bg-accent" : "border border-foreground-muted bg-background"
						}`}
					/>
					<p className={compact ? "text-[15px] text-foreground" : "font-medium text-foreground"}>{title}</p>
					<p className="font-mono text-[13px] text-foreground-muted">{period}</p>
				</li>
			))}
		</ol>
	);
}
