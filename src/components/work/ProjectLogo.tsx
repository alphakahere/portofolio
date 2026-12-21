import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * 48px circle (64px with `large`) with the whole logo inside, 8px padding (12px on the sides for wide wordmarks, `tile`, so they
 * clear the curve). Filled with `border`, or white for `tile`. Decorative: the project name always follows.
 * A missing logo is a dashed initial.
 */
type Props = { project: Project; /** 64px, for the case study header. */ large?: boolean };

export default function ProjectLogo({ project: { logo, name }, large = false }: Props) {
	const size = large ? "h-16 w-16" : "h-12 w-12";
	if (!logo) {
		return (
			<span
				aria-hidden="true"
				className={`flex ${size} shrink-0 items-center justify-center rounded-pill border border-dashed border-border font-mono text-lg text-foreground-muted`}
			>
				{name.charAt(0)}
			</span>
		);
	}
	return (
		<span
			className={`block ${size} shrink-0 rounded-pill border border-border ${logo.tile ? `bg-white ${large ? "px-4 py-3" : "px-3 py-2"}` : `bg-border ${large ? "p-3" : "p-2"}`}`}
		>
			<span className="relative block h-full w-full">
				<Image
					src={logo.src}
					alt=""
					fill
					sizes={large ? "40px" : "32px"}
					className="object-contain"
				/>
			</span>
		</span>
	);
}
