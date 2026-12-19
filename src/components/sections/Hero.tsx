import { useLocale, useTranslations } from "next-intl";
import HeroStats from "./HeroStats";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import { HeroMapBackground, HeroMapInline } from "@/components/map/HeroMap";

export default function Hero() {
	const t = useTranslations("hero");
	const locale = useLocale();

	return (
		<section className="relative overflow-hidden pb-12 pt-16 lg:pb-24 lg:pt-28">
			<HeroMapBackground />
			<div
				aria-hidden="true"
				className="absolute left-[-10%] top-[10%] h-4/5 w-[70%] bg-[radial-gradient(closest-side,rgb(var(--accent)/0.1),transparent)]"
			/>
			<div className="page-container relative">
				<p className="flex items-baseline gap-2.5 font-mono text-[13px] leading-normal text-foreground-muted">
					<span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-pill bg-accent" />
					{t("eyebrow")}
				</p>
				<h1 className="mt-7 max-w-[900px] text-[clamp(36px,11.3vw,44px)] font-semibold leading-[1.02] tracking-[-0.045em] md:text-7xl">
					{t.rich("headline", {
						nb: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
					})}
				</h1>
				<div className="mt-10">
					<HeroStats />
				</div>
				<div className="mb-10 mt-10 flex flex-wrap gap-3">
					<Button href={`/${locale}#work`}>{t("primaryCta")}</Button>
					<Button href={`/${locale}#contact`} variant="secondary">
						{t("secondaryCta")}
					</Button>
				</div>
				<SocialLinks />
			</div>
			<HeroMapInline />
		</section>
	);
}
