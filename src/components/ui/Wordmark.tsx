import Link from "next/link";
import { useLocale } from "next-intl";

export default function Wordmark({ className = "" }: { className?: string }) {
	const locale = useLocale();
	return (
		<Link
			href={`/${locale}`}
			className={`inline-flex h-11 items-center whitespace-nowrap font-semibold tracking-tight text-foreground sm:text-lg ${className}`}
		>
			ALPHAKAHERE<span className="text-accent">.</span>
		</Link>
	);
}
