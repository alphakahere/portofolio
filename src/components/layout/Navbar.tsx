import { useLocale, useTranslations } from "next-intl";
import { navItems } from "@/data/site";
import Wordmark from "@/components/ui/Wordmark";
import LangToggle from "@/components/ui/LangToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import NavPill from "./NavPill";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
	const t = useTranslations("nav");
	const locale = useLocale();
	const links = navItems.map(({ key, path }) => ({
		key,
		href: `/${locale}${path}`,
		label: t(key),
	}));

	// Contact is only listed in the mobile menu; on desktop the hero links to it.
	const pillLinks = links.filter(({ key }) => key !== "contact");

	return (
		<header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
			<div className="page-container relative flex h-16 items-center gap-2 sm:gap-3 lg:gap-5">
				<Wordmark className="mr-auto" />

				<NavPill links={pillLinks} navLabel={t("mainLabel")} />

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
