"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/data/site";

type Props = { label: string; locale: string };

/** One link to the current page in the other language. */
export default function LangToggle({ label, locale }: Props) {
	const other = locales.find((l) => l !== locale) ?? locales[0];
	const rest = usePathname().split("/").slice(2).join("/");

	return (
		<Link
			href={`/${other}${rest ? `/${rest}` : ""}`}
			hrefLang={other}
			aria-label={label}
			className="group inline-flex h-11 items-center gap-1 whitespace-nowrap font-mono text-xs uppercase text-foreground-muted"
		>
			{locales.map((l, i) => (
				<span key={l} className="contents">
					{i > 0 && <span>/</span>}
					<span
						className={
							l === locale ? "text-foreground" : "transition-colors group-hover:text-foreground"
						}
					>
						{l}
					</span>
				</span>
			))}
		</Link>
	);
}
