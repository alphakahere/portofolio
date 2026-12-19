import Link from "next/link";
import { useLocale } from "next-intl";
import { site } from "@/data/site";

export default function Wordmark({ className = "" }: { className?: string }) {
	const locale = useLocale();
	return (
		<Link
			href={`/${locale}`}
			className={`inline-flex h-11 items-center whitespace-nowrap font-semibold text-foreground ${className}`}
		>
			{site.name}
		</Link>
	);
}
