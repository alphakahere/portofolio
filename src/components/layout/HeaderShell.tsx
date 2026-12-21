"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Sticky header that stays transparent at the top of the page, so the hero's dot grid shows behind it,
 * and gets its translucent background and blur once the page scrolls.
 */
export default function HeaderShell({ children }: { children: ReactNode }) {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 0);
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);

	return (
		<header
			data-scrolled={scrolled}
			className="sticky top-0 z-40 data-[scrolled=true]:bg-background/80 data-[scrolled=true]:backdrop-blur-md"
		>
			{children}
		</header>
	);
}
