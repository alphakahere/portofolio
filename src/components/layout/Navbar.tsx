import { useTranslations } from "next-intl";
import { navItems } from "@/data/site";
import Wordmark from "@/components/ui/Wordmark";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import ThemeToggle from "@/components/ui/ThemeToggle";
import ButtonLink from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
	const t = useTranslations("nav");
	const links = navItems.map((item) => ({ ...item, label: t(item.key) }));
	// Contact is the one button of the header; the other links sit in the pill.
	const pillLinks = links.filter((link) => link.key !== "contact");
	const contact = links.find((link) => link.key === "contact");

	return (
		<header className="ink sticky top-0 z-40 bg-background/80 backdrop-blur-md">
			<div className="page-container relative flex h-16 items-center justify-between gap-6 lg:h-20">
				<Wordmark />

				<nav
					aria-label={t("mainLabel")}
					className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
				>
					<ul className="flex items-center gap-1 rounded-full border border-border bg-surface/60 p-1">
						{pillLinks.map(({ key, href, label, ...rest }) => (
							<li key={key}>
								<a
									href={href}
									{...("external" in rest
										? { target: "_blank", rel: "noopener noreferrer" }
										: {})}
									className="block rounded-full px-4 py-1.5 text-sm text-foreground/80 transition-colors duration-150 hover:bg-surface-secondary hover:text-foreground"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center gap-3 sm:gap-4">
					<LanguageSwitcher />
					<ThemeToggle labelToDark={t("switchToDark")} labelToLight={t("switchToLight")} />
					{contact && (
						<span className="hidden lg:block">
							<ButtonLink href={contact.href} arrow={false}>
								{contact.label}
							</ButtonLink>
						</span>
					)}
					<MobileMenu
						links={links.map(({ key, href, label, ...rest }) => ({
							key,
							href,
							label,
							external: "external" in rest,
						}))}
						openLabel={t("openMenu")}
						closeLabel={t("closeMenu")}
					/>
				</div>
			</div>
		</header>
	);
}
