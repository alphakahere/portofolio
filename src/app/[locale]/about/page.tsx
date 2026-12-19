import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import PageShell from "@/components/layout/PageShell";
import Stack from "@/components/sections/Stack";
import TextLink from "@/components/ui/TextLink";
import { facts, nowItems, principles } from "@/data/profile";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import portrait from "../../../../public/images/profile.png";

type Props = { params: { locale: Locale } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "about" });
	return pageMetadata({
		locale,
		path: "/about",
		title: t("title"),
		description: t("metaDescription"),
	});
}

export default async function AboutPage({ params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("about");
	const tHero = await getTranslations("hero");

	return (
		<PageShell title={t("title")}>
			<div className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_340px] lg:grid-rows-[auto_1fr]">
				<div className="lg:col-start-2">
					<Image
						src={portrait}
						alt={t("portraitAlt")}
						priority
						sizes="340px"
						className="h-auto w-full max-w-[340px] rotate-3 rounded-md grayscale border border-border"
					/>
					<TextLink href={`/${locale}#contact`} className="mt-6">
						{tHero("secondaryCta")}
					</TextLink>
				</div>
				<div className="max-w-[640px] space-y-5 text-foreground-secondary lg:col-start-1 lg:row-span-2 lg:row-start-1">
					<p className="text-lg text-foreground md:text-[20px]">{t("text")}</p>
					<p>{t("story")}</p>
					<p>{t("between")}</p>
					<p>{t("writing")}</p>
					<TextLink href={`/${locale}/blog`}>{t("readBlog")}</TextLink>
				</div>
				<dl className="border-b border-border lg:col-start-2">
					{facts.map((key) => (
						<div
							key={key}
							className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-border py-3"
						>
							<dt className="eyebrow">{t(`facts.${key}.label`)}</dt>
							<dd className="font-mono text-[13px] text-foreground-secondary">
								{t(`facts.${key}.value`)}
							</dd>
						</div>
					))}
				</dl>
			</div>

			<PageSection id="principles" title={t("principlesTitle")}>
				<ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
					{principles.map((key) => (
						<li key={key}>
							<h3 className="text-xl font-semibold">{t(`principles.${key}.title`)}</h3>
							<p className="mt-1.5 max-w-[520px] text-foreground-secondary">
								{t(`principles.${key}.text`)}
							</p>
						</li>
					))}
				</ul>
			</PageSection>

			<Stack />

			<PageSection id="now" title={t("nowTitle")}>
				<dl className="border-b border-border">
					{nowItems.map((key) => (
						<div
							key={key}
							className="grid gap-2 border-t border-border py-5 md:grid-cols-[180px_1fr] md:gap-6"
						>
							<dt className="eyebrow md:leading-[26px]">{t(`now.${key}.label`)}</dt>
							<dd className="max-w-[620px] text-foreground-secondary">{t(`now.${key}.text`)}</dd>
						</div>
					))}
				</dl>
			</PageSection>
		</PageShell>
	);
}
