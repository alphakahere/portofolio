import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * 48px circle. Decorative: the project name always follows. Wordmarks (`tile`) sit whole on white,
 * square marks fill the circle, and a missing logo is a dashed initial.
 */
export default function ProjectLogo({ project: { logo, name } }: { project: Project }) {
	if (!logo) {
		return (
			<span
				aria-hidden="true"
				className="flex h-12 w-12 shrink-0 items-center justify-center rounded-pill border border-dashed border-border font-mono text-lg text-foreground-muted"
			>
				{name.charAt(0)}
			</span>
		);
	}
	return (
		<span
			className={`relative block h-12 w-12 shrink-0 overflow-hidden rounded-pill border border-border ${logo.tile ? "bg-white" : ""}`}
		>
			<Image
				src={logo.src}
				alt=""
				fill
				sizes="48px"
				className={logo.tile ? "object-contain p-1.5" : "object-cover"}
			/>
		</span>
	);
}
