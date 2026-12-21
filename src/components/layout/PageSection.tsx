import type { ReactNode } from "react";

type Props = { id: string; title: string; intro?: string; children: ReactNode };

/** Titled section, with an optional intro, of an inner page, inside PageShell. */
export default function PageSection({ id, title, intro, children }: Props) {
	return (
		<section aria-labelledby={`${id}-title`} className="mt-16 md:mt-[88px]">
			<h2 id={`${id}-title`} className={`${intro ? "mb-4" : "mb-10"} text-4xl font-semibold`}>
				{title}
			</h2>
			{intro && <p className="mb-8 max-w-[640px] text-foreground-secondary">{intro}</p>}
			{children}
		</section>
	);
}
