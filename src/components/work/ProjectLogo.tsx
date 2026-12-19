import Image from "next/image";
import type { Project } from "@/data/projects";

/** 48px high. Decorative: the project name always follows. A missing logo is a dashed initial. */
export default function ProjectLogo({ project: { logo, name } }: { project: Project }) {
	if (!logo) {
		return (
			<span
				aria-hidden="true"
				className="flex h-12 w-12 items-center justify-center rounded-md border border-dashed border-border font-mono text-lg text-foreground-muted"
			>
				{name.charAt(0)}
			</span>
		);
	}
	return (
		<Image
			src={logo.src}
			alt=""
			width={logo.width}
			height={logo.height}
			// Dark wordmarks need a white tile in both themes
			className={`h-12 w-auto rounded-md ${logo.tile ? "bg-white px-2.5 py-1.5" : ""}`}
		/>
	);
}
