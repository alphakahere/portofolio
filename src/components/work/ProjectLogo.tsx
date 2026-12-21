import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * 48px circle with the whole logo inside, 8px padding (12px on the sides for wide wordmarks, `tile`, so they
 * clear the curve). Filled with `border`, or white for `tile`. Decorative: the project name always follows.
 * A missing logo is a dashed initial.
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
			className={`block h-12 w-12 shrink-0 rounded-pill border border-border ${logo.tile ? "bg-white px-3 py-2" : "bg-border p-2"}`}
		>
			<span className="relative block h-full w-full">
				<Image src={logo.src} alt="" fill sizes="32px" className="object-contain" />
			</span>
		</span>
	);
}
