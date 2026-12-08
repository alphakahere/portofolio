import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import ButtonLink from "@/components/ui/Button";
import HeroSketch from "@/components/ui/HeroSketch";
import { site } from "@/data/site";

export default function Hero() {
	const t = useTranslations("hero");

	return (
		<section aria-labelledby="hero-title" className="ink relative overflow-hidden">
			<div className="page-container grid items-center gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
				<div className="lg:col-span-7">
					<p className="eyebrow mb-6">{t("eyebrow")}</p>
					<h1
						id="hero-title"
						className="mb-6 font-serif text-[clamp(2.5rem,6vw,4rem)] leading-[1.05] text-foreground"
					>
						{t.rich("headline", {
							em: (chunks) => <span className="text-accent">{chunks}</span>,
						})}
					</h1>
					<p className="mb-8 max-w-xl text-lg text-foreground/80">{t("text")}</p>
					<div className="mb-8 flex flex-wrap gap-3">
						<ButtonLink href="#work">{t("primaryCta")}</ButtonLink>
						<ButtonLink href={`mailto:${site.email}`} variant="secondary">
							{t("secondaryCta")}
						</ButtonLink>
					</div>
					<p className="flex items-center gap-2 text-sm text-foreground/80">
						<MapPin size={16} aria-hidden="true" className="text-muted" />
						{t("location")}
					</p>
				</div>

				<div className="lg:col-span-5">
					<HeroSketch className="mx-auto w-full max-w-[280px] text-foreground/70 sm:max-w-[360px] lg:mr-0 lg:max-w-[420px]" />
				</div>
			</div>
		</section>
	);
}
