import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

type Props = { id: string; title: string; children: ReactNode };

/** Homepage section: top border, vertical rhythm, h2 and scroll reveal. */
export default function Section({ id, title, children }: Props) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="section">
			<div className="page-container">
				<Reveal>
					<h2 id={`${id}-title`} className="mb-10 text-4xl font-semibold">
						{title}
					</h2>
					{children}
				</Reveal>
			</div>
		</section>
	);
}
