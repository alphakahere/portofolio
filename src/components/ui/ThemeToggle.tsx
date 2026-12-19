"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

type Props = { labelToDark: string; labelToLight: string };

/** Icons and labels are switched with CSS (`dark:`), so server and client markup match. */
export default function ThemeToggle({ labelToDark, labelToLight }: Props) {
	const { resolvedTheme, setTheme } = useTheme();

	return (
		<button
			type="button"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
			className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border text-foreground-secondary transition-colors hover:text-foreground"
		>
			<Moon size={18} strokeWidth={1.6} aria-hidden="true" className="dark:hidden" />
			<Sun size={18} strokeWidth={1.6} aria-hidden="true" className="hidden dark:block" />
			<span className="sr-only dark:hidden">{labelToDark}</span>
			<span className="sr-only hidden dark:inline">{labelToLight}</span>
		</button>
	);
}
