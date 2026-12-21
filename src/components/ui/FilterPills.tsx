type Props = {
	/** Accessible name of the group. */
	label: string;
	filters: { key: string; label: string; count: number }[];
	active: string;
	onChange: (key: string) => void;
	className?: string;
};

/** Pill buttons with a count; the active one is filled, like the menu. */
export default function FilterPills({ label, filters, active, onChange, className = "" }: Props) {
	return (
		<div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
			{filters.map(({ key, label, count }) => (
				<button
					key={key}
					type="button"
					aria-pressed={key === active}
					onClick={() => onChange(key)}
					className={`inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border px-4 text-sm transition-colors duration-200 hover:text-foreground ${
						key === active ? "bg-border text-foreground" : "text-foreground-secondary"
					}`}
				>
					{label}
					<span className="font-mono text-xs">{count}</span>
				</button>
			))}
		</div>
	);
}
