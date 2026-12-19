type Props = { value: string; label: string };

/** A `<dt>/<dd>` pair: wrap in a `<dl>`. */
export default function StatBlock({ value, label }: Props) {
	return (
		<div className="flex flex-col-reverse justify-end gap-2 border-t border-border py-8 first:border-t-0 md:border-l md:border-t-0 md:px-6 md:py-10 md:first:border-l-0 md:first:pl-0">
			<dt className="eyebrow">{label}</dt>
			<dd className="text-5xl font-semibold">{value}</dd>
		</div>
	);
}
