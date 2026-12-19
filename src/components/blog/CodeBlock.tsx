import { highlight } from "sugar-high";

const HIGHLIGHTED = new Set(["javascript", "js", "jsx", "typescript", "ts", "tsx", "json"]);

type Props = { code: string; language?: string; filename?: string };

/** Highlighted on the server; token colors are the `--sh-*` variables in globals.css. */
export default function CodeBlock({ code, language, filename }: Props) {
	const source = code.trimEnd();
	const className = "font-mono text-[13px] leading-[1.7]";

	return (
		<figure className="my-6 overflow-hidden rounded-md border border-border bg-surface">
			{filename && (
				<figcaption className="border-b border-border px-4 py-2 font-mono text-xs text-foreground-muted">
					{filename}
				</figcaption>
			)}
			{/* Focusable so keyboard users can scroll long lines */}
			<pre tabIndex={0} className="overflow-x-auto p-4">
				{language && HIGHLIGHTED.has(language) ? (
					// sugar-high escapes the source before adding its own spans
					<code className={className} dangerouslySetInnerHTML={{ __html: highlight(source) }} />
				) : (
					<code className={className}>{source}</code>
				)}
			</pre>
		</figure>
	);
}
