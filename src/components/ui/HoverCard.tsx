"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";

type Props = {
	name: string;
	description: string;
	/** Public site. Without one, the trigger is a button and the card shows `internalLabel`. */
	href: string | null;
	internalLabel: string;
};

/**
 * A product name in running text that shows a small card (description, site or "internal tool")
 * on hover or keyboard focus. Escape closes it; the pointer can move onto the card without closing it.
 */
export default function HoverCard({ name, description, href, internalLabel }: Props) {
	const [open, setOpen] = useState(false);
	const id = useId();
	const host = href ? new URL(href).hostname.replace(/^www\./, "") : null;
	const triggerProps = {
		"aria-describedby": id,
		onFocus: () => setOpen(true),
		onBlur: () => setOpen(false),
		onKeyDown: (e: React.KeyboardEvent) => e.key === "Escape" && setOpen(false),
		className:
			"font-medium text-foreground underline decoration-foreground-muted decoration-dotted underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent",
	};

	return (
		<span
			className="relative inline-block"
			onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
			onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
		>
			{href ? (
				<a href={href} {...triggerProps}>
					{name}
				</a>
			) : (
				<button type="button" {...triggerProps} onClick={() => setOpen((o) => !o)}>
					{name}
				</button>
			)}
			<span
				id={id}
				role="tooltip"
				hidden={!open}
				className="absolute left-0 top-full z-20 w-[min(18rem,calc(100vw-40px))] pt-2"
			>
				<span className="block rounded-md border border-border bg-surface-elevated p-4 text-left">
					<span className="block font-semibold text-foreground first-letter:uppercase">{name}</span>
					<span className="mt-1 block text-sm leading-relaxed text-foreground-secondary">
						{description}
					</span>
					<span className="mt-3 flex items-center gap-1.5 font-mono text-xs text-foreground-muted">
						{host ? (
							<ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
						) : (
							<Lock aria-hidden="true" className="h-3.5 w-3.5" />
						)}
						{host ?? internalLabel}
					</span>
				</span>
			</span>
		</span>
	);
}
