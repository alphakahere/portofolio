import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

type Props = { id: string; title: string; aside?: string; children: ReactNode };

/** Homepage section: top border, vertical rhythm, h2 and scroll reveal. */
export default function Section({ id, title, aside, children }: Props) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="section">
			<div className="page-container">
				<Reveal>
					<div className="mb-10 flex items-end justify-between gap-4 md:mb-12">
						<h2 id={`${id}-title`} className="text-4xl font-semibold">
							{title}
						</h2>
						{aside && <span className="eyebrow">{aside}</span>}
					</div>
					{children}
				</Reveal>
			</div>
		</section>
	);
}
