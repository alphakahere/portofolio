import { useLocale, useTranslations } from "next-intl";
import { site } from "@/data/site";

export default function Footer() {
	const t = useTranslations("footer");
	const locale = useLocale();

	return (
		<footer className="border-t border-border">
			<div className="page-container flex min-h-[72px] flex-wrap items-center justify-between gap-x-6 font-mono text-xs text-foreground-muted">
				<span>
					© {new Date().getFullYear()} {site.name}
				</span>
				<span>
					{locale.toUpperCase()} · <span className="dark:hidden">{t("light")}</span>
					<span className="hidden dark:inline">{t("dark")}</span>
				</span>
				<a
					href="#main"
					className="inline-flex h-11 items-center transition-colors hover:text-foreground"
				>
					{t("backToTop")} ↑
				</a>
			</div>
		</footer>
	);
}
