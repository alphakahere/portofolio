"use client";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

type Props = { labelToDark: string; labelToLight: string };

type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => unknown };

const icon = "absolute transition duration-300 ease-out";

/**
 * Icons and labels are switched with CSS (`dark:`), so server and client markup match.
 * The page cross-fades between themes where the View Transitions API is available.
 */
export default function ThemeToggle({ labelToDark, labelToLight }: Props) {
	const { resolvedTheme, setTheme } = useTheme();

	const toggle = () => {
		const apply = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
		const doc = document as ViewTransitionDocument;
		if (
			!doc.startViewTransition ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			apply();
			return;
		}
		// The new theme must be in the DOM when the callback returns.
		doc.startViewTransition(() => flushSync(apply));
	};

	return (
		<button
			type="button"
			onClick={toggle}
			className="icon-button group"
		>
			<span className="flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:rotate-[20deg]">
				<Moon
					size={18}
					strokeWidth={1.6}
					aria-hidden="true"
					className={`${icon} dark:-rotate-90 dark:scale-50 dark:opacity-0`}
				/>
				<Sun
					size={18}
					strokeWidth={1.6}
					aria-hidden="true"
					className={`${icon} rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`}
				/>
			</span>
			<span className="sr-only dark:hidden">{labelToDark}</span>
			<span className="sr-only hidden dark:inline">{labelToLight}</span>
		</button>
	);
}
