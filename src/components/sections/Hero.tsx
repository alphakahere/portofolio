import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import HeroStats from "./HeroStats";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import avatar from "../../../public/images/hero-avatar.png";

export default function Hero() {
	const t = useTranslations("hero");
	const locale = useLocale();

	return (
		<section className="relative overflow-x-clip pb-12 pt-16 lg:pb-20 lg:pt-20">
			{/* Starts 64px higher, behind the transparent header, and stays within the page width. */}
			<div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-16 bottom-0">
				<div className="max-w-[1400px] mx-auto h-full">
					<div className="dot-grid h-full" />
				</div>
			</div>
			<div
				aria-hidden="true"
				className="absolute left-[-10%] top-[10%] hidden h-4/5 w-[70%] bg-[radial-gradient(closest-side,rgb(var(--accent)/0.1),transparent)] dark:block"
			/>
			<div className="page-container relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
				{/* Avatar: above the text on small screens, centered in the space to its right from `lg`. */}
				<div className="lg:order-last lg:flex lg:flex-1 lg:-translate-y-28 lg:justify-center">
					<Image
						src={avatar}
						alt={t("portraitAlt")}
						width={200}
						height={200}
						priority
						placeholder="blur"
						className="h-[120px] w-[120px] rounded-pill lg:h-[200px] lg:w-[200px] border-4 border-border bg-surface object-cover"
					/>
				</div>
				<div className="max-w-[720px]">
					<p className="flex items-baseline gap-2.5 font-mono text-[13px] leading-normal text-foreground-muted">
						<span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-pill bg-accent" />
						{t("eyebrow")}
					</p>
					<h1 className="mt-7 text-[clamp(32px,10vw,40px)] font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl">
						{t.rich("headline", {
							nb: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
						})}
					</h1>
					<div className="mt-7 space-y-4 text-lg text-foreground-secondary md:text-[20px]">
						<p>{t("lead")}</p>
						<p>{t("leadSecondary")}</p>
					</div>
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
			</div>
		</section>
	);
}
