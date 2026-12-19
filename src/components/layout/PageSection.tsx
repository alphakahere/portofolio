import type { ReactNode } from "react";

type Props = { id: string; title: string; children: ReactNode };

/** Titled section of an inner page, inside PageShell. */
export default function PageSection({ id, title, children }: Props) {
	return (
		<section aria-labelledby={`${id}-title`} className="mt-16 md:mt-[88px]">
			<h2 id={`${id}-title`} className="mb-10 text-4xl font-semibold">
				{title}
			</h2>
			{children}
		</section>
	);
}
