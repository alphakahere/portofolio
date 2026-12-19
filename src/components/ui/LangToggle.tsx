"use client";
import { useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/data/site";

type Props = { label: string; locale: string };

const segment = "relative items-center justify-center rounded-pill font-mono text-xs uppercase";
const SEGMENT_WIDTH = 40;

// Switching language remounts the layout, so the previous locale is kept outside React
// to let the new thumb slide in from the old position.
let previousLocale: string | null = null;

/**
 * EN | FR segmented control. A sliding thumb marks the active language, which is inert; the
 * other links to the current page in that language. Phones only show the link.
 */
export default function LangToggle({ label, locale }: Props) {
	const rest = usePathname().split("/").slice(2).join("/");
	const activeIndex = locales.findIndex((l) => l === locale);

	// A ref callback runs before paint, so the thumb never flashes at its final position.
	const thumbRef = useCallback(
		(thumb: HTMLSpanElement | null) => {
			if (!thumb) return;
			const from = locales.findIndex((l) => l === previousLocale);
			previousLocale = locale;
			if (from === -1 || from === activeIndex) return;
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			thumb.animate(
				[from, activeIndex].map((i) => ({ transform: `translateX(${i * SEGMENT_WIDTH}px)` })),
				{ duration: 250, easing: "ease-out" }
			);
		},
		[locale, activeIndex]
	);

	return (
		<div className="relative flex h-11 shrink-0 items-stretch rounded-pill border border-border sm:p-[3px]">
			<span
				ref={thumbRef}
				aria-hidden="true"
				style={{ width: SEGMENT_WIDTH, transform: `translateX(${activeIndex * SEGMENT_WIDTH}px)` }}
				className="absolute inset-y-[3px] left-[3px] hidden rounded-pill bg-border sm:block"
			/>
			{locales.map((l) =>
				l === locale ? (
					<span
						key={l}
						aria-hidden="true"
						className={`${segment} hidden w-10 text-foreground sm:inline-flex`}
					>
						{l}
					</span>
				) : (
					<Link
						key={l}
						href={`/${l}${rest ? `/${rest}` : ""}`}
						hrefLang={l}
						aria-label={label}
						className={`${segment} inline-flex w-[42px] text-foreground-secondary transition-colors duration-200 after:absolute after:-inset-1 hover:text-foreground sm:w-10`}
					>
						{l}
					</Link>
				)
			)}
		</div>
	);
}
