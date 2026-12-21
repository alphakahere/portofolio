import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

type Props = { id: string; title: string; intro?: string; children: ReactNode };

/** Homepage section: vertical rhythm, h2 with an optional intro, and scroll reveal. */
export default function Section({ id, title, intro, children }: Props) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="section">
			<div className="page-container">
				<Reveal>
					<h2 id={`${id}-title`} className={`${intro ? "mb-4" : "mb-10"} text-4xl font-semibold`}>
						{title}
					</h2>
					{intro && <p className="mb-10 max-w-[640px] text-lg text-foreground-secondary">{intro}</p>}
					{children}
				</Reveal>
			</div>
		</section>
	);
}
