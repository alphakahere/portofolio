import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { navItems } from "@/data/site";
import Wordmark from "@/components/ui/Wordmark";
import LangToggle from "@/components/ui/LangToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
	const t = useTranslations("nav");
	const locale = useLocale();
	const links = navItems.map(({ key, hash }) => ({
		key,
		href: `/${locale}#${hash}`,
		label: t(key),
	}));

	// Contact is only listed in the mobile menu; on desktop the hero links to it.
	const pillLinks = links.filter(({ key }) => key !== "contact");

	return (
		<header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
			<div className="page-container relative flex h-16 items-center gap-2 sm:gap-3 lg:gap-5">
				<Wordmark className="mr-auto" />

				<nav
					aria-label={t("mainLabel")}
					className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
				>
					<ul className="flex items-center rounded-pill border border-border bg-surface/60 px-1">
						{pillLinks.map(({ key, href, label }) => (
							<li key={key}>
								<Link
									href={href}
									className="group inline-flex h-11 items-center rounded-pill text-sm text-foreground-secondary transition-colors hover:text-foreground"
								>
									<span className="rounded-pill px-4 py-1.5 transition-colors group-hover:bg-border">
										{label}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</nav>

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
