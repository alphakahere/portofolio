import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUp } from "lucide-react";
import Wordmark from "@/components/ui/Wordmark";
import { socials } from "@/components/ui/SocialLinks";
import { navItems, site } from "@/data/site";

/** Two quiet rows: wordmark and pages, then copyright, social icons and back to top. */
export default function Footer() {
	const t = useTranslations("footer");
	const tNav = useTranslations("nav");
	const tHero = useTranslations("hero");
	const locale = useLocale();

	return (
		<footer className="page-container pb-4">
			<div className="flex flex-col gap-x-8 pb-4 md:flex-row md:items-center md:justify-between">
				<Wordmark className="self-start" />
				<nav aria-label={t("navLabel")}>
					<ul className="flex flex-wrap gap-x-6 sm:gap-x-8">
						{navItems.map(({ key, path }) => (
							<li key={key}>
								<Link
									href={`/${locale}${path}`}
									className="inline-flex h-11 items-center text-sm text-foreground-secondary transition-colors hover:text-foreground"
								>
									{tNav(key)}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-border pt-4 font-mono text-xs text-foreground-muted md:grid md:grid-cols-3">
				<span>
					© {new Date().getFullYear()} {site.name}
				</span>
				<ul
					aria-label={tHero("socialLabel")}
					className="-order-1 -ml-3 flex w-full md:order-none md:ml-0 md:w-auto md:justify-center"
				>
					{socials.map(({ label, href, icon }) => (
						<li key={label}>
							<a
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={label}
								className="inline-flex h-11 w-11 items-center justify-center transition-colors hover:text-foreground"
							>
								{icon}
							</a>
						</li>
					))}
				</ul>
				<a
					href="#main"
					className="inline-flex h-11 items-center gap-2 transition-colors hover:text-foreground md:justify-self-end"
				>
					{t("backToTop")}
					<ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
				</a>
			</div>
		</footer>
	);
}
