import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { navItems } from "@/data/site";
import Wordmark from "@/components/ui/Wordmark";
import LangToggle from "@/components/ui/LangToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LocalClock from "@/components/ui/LocalClock";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
	const t = useTranslations("nav");
	const locale = useLocale();
	const links = navItems.map(({ key, hash }) => ({
		key,
		href: `/${locale}#${hash}`,
		label: t(key),
	}));

	return (
		<header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
			<div className="page-container flex h-16 items-center gap-2 sm:gap-3 lg:gap-7">
				<Wordmark className="mr-auto" />

				<nav aria-label={t("mainLabel")} className="hidden lg:block">
					<ul className="flex items-center gap-7">
						{links.map(({ key, href, label }) => (
							<li key={key}>
								<Link
									href={href}
									className="inline-flex h-11 items-center text-sm text-foreground-secondary transition-colors hover:text-foreground"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<LocalClock className="hidden sm:block" />
				<LangToggle label={t("switchLanguage")} locale={locale} />
				<ThemeToggle labelToDark={t("switchToDark")} labelToLight={t("switchToLight")} />
				<MobileMenu
					links={links}
					navLabel={t("mainLabel")}
					openLabel={t("openMenu")}
					closeLabel={t("closeMenu")}
				/>
			</div>
		</header>
	);
}
