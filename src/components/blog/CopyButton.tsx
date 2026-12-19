"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = { text: string; label: string; copiedLabel: string; lang: string };

export default function CopyButton({ text, label, copiedLabel, lang }: Props) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>();

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			// Clipboard blocked or unavailable: don't claim the code was copied
			return;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), 2000);
	};

	const Icon = copied ? Check : Copy;

	return (
		<>
			<button
				type="button"
				lang={lang}
				onClick={copy}
				className="absolute right-0 top-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-bl-md bg-surface text-foreground-muted transition-colors hover:text-foreground focus-visible:-outline-offset-2"
			>
				<Icon size={16} strokeWidth={1.6} aria-hidden="true" />
				<span className="sr-only">{label}</span>
			</button>
			<span role="status" lang={lang} className="sr-only">
				{copied ? copiedLabel : ""}
			</span>
		</>
	);
}
