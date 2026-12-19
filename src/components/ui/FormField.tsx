type Props = { name: string; label: string; multiline?: boolean; autoComplete?: string };

const control =
	"w-full rounded-sm border border-border bg-transparent px-3 py-3 text-base text-foreground focus-visible:outline-accent";

export default function FormField({ name, label, multiline = false, autoComplete }: Props) {
	const id = `field-${name}`;
	return (
		<div>
			<label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
				{label}
			</label>
			{multiline ? (
				<textarea id={id} name={name} rows={4} required className={control} />
			) : (
				<input
					id={id}
					name={name}
					type="text"
					required
					autoComplete={autoComplete}
					className={control}
				/>
			)}
		</div>
	);
}
