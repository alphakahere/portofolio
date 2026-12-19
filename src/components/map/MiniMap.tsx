import { projects, type Project } from "@/data/projects";

// Equirectangular projection of 19°W–8°W, 17.5°N–5°N onto the 200×240 frame.
const x = (lng: number) => ((lng + 19) / 11) * 200;
const y = (lat: number) => ((17.5 - lat) / 12.5) * 240;

type Props = { active: Project["slug"]; label: string };

export default function MiniMap({ active, label }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 200 240"
			width="200"
			height="240"
			className="hidden shrink-0 rounded-md border border-border bg-surface text-border lg:block"
		>
			<g fill="none" stroke="currentColor">
				<path d="M0 60Q100 72 200 60" />
				<path d="M0 120Q100 134 200 120" />
				<path d="M0 180Q100 196 200 180" />
				<path d="M50 0Q30 120 50 240" />
				<path d="M100 0V240" />
				<path d="M150 0Q170 120 150 240" />
			</g>
			{projects.map(({ slug, coordinates }) => (
				<circle
					key={slug}
					cx={x(coordinates.lng)}
					cy={y(coordinates.lat)}
					r="4"
					className={`fill-accent transition-opacity ${slug === active ? "" : "opacity-50"}`}
				/>
			))}
			<text x="12" y="226" className="fill-foreground-muted font-mono text-xs">
				{label}
			</text>
		</svg>
	);
}
