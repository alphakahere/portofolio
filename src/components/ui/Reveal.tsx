"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades content in once as it enters the viewport. Content is visible by default and only
 * hidden after mount when it sits below the fold, so it never depends on JavaScript.
 */
export default function Reveal({ children }: { children: ReactNode }) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (el.getBoundingClientRect().top < window.innerHeight) return;

		el.style.opacity = "0";
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			el.style.opacity = "";
			el.animate(
				[
					{ opacity: 0, transform: "translateY(8px)" },
					{ opacity: 1, transform: "none" },
				],
				{ duration: 280, easing: "ease-out" }
			);
		});
		observer.observe(el);
		return () => {
			observer.disconnect();
			el.style.opacity = "";
		};
	}, []);

	return <div ref={ref}>{children}</div>;
}
