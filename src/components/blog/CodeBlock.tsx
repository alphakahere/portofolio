import { useLocale, useTranslations } from "next-intl";
import { highlight } from "sugar-high";
import CopyButton from "./CopyButton";

const HIGHLIGHTED = new Set(["javascript", "js", "jsx", "typescript", "ts", "tsx", "json"]);

type Props = { code: string; language?: string; filename?: string };

/** Highlighted on the server; token colors are the `--sh-*` variables in globals.css. */
export default function CodeBlock({ code, language, filename }: Props) {
	const t = useTranslations("blog");
	const locale = useLocale();
	const source = code.trimEnd();
	const className = "font-mono text-[13px] leading-[1.7]";

	return (
		<figure className="relative my-6 overflow-hidden rounded-md border border-border bg-surface">
			{filename && (
				<figcaption className="flex min-h-[45px] items-center border-b border-border py-2 pl-4 pr-12 font-mono text-xs text-foreground-muted">
					<span className="min-w-0 break-words">{filename}</span>
				</figcaption>
			)}
			<CopyButton text={source} label={t("copy")} copiedLabel={t("copied")} lang={locale} />
			{/* Focusable so keyboard users can scroll long lines; right padding keeps line ends clear of the button */}
			<pre tabIndex={0} className={`overflow-x-auto p-4 ${filename ? "" : "pr-12"}`}>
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
