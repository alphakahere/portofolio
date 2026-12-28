import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import PageShell from "@/components/layout/PageShell";
import Process from "@/components/sections/Process";
import Stack from "@/components/sections/Stack";
import ContactLinks from "@/components/ui/ContactLinks";
import TextLink from "@/components/ui/TextLink";
import { facts } from "@/data/profile";
import { aboutPublished, locales, type Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import portrait from "../../../../public/images/about-portrait.png";

/* While the page is hidden, production generates no path for it, so it is a real 404.
   (`notFound()` in a static page answers 200 on this Next version.) */
export const dynamicParams = false;
export function generateStaticParams() {
	const hidden = !aboutPublished && process.env.NODE_ENV === "production";
	return hidden ? [] : locales.map((locale) => ({ locale }));
}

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
	const bio = t.raw("bio") as string[];

	return (
		<PageShell>
			<div className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_420px] lg:grid-rows-[auto_1fr]">
				<div className="max-w-[640px] space-y-5 text-foreground-secondary lg:col-start-1 lg:row-start-1">
					<h1 className="mb-8 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground md:text-4xl">
						{t("lead")}
					</h1>
					{bio.map((paragraph, i) => (
						<p key={paragraph} className={i === 0 ? "text-lg text-foreground md:text-[20px]" : undefined}>
							{paragraph}
						</p>
					))}
				</div>
				<div className="lg:col-start-2 lg:row-start-1">
					<Image
						src={portrait}
						alt={t("portraitAlt")}
						priority
						placeholder="blur"
						sizes="420px"
						className="h-auto w-full max-w-[420px] rotate-3 rounded-md border border-border grayscale"
					/>
				</div>
				<div className="lg:col-start-2 lg:row-start-2">
					<dl className="border-b border-border">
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
					<ContactLinks className="mt-10" />
				</div>
				<div className="max-w-[640px] space-y-14 lg:col-start-1 lg:row-start-2">
					{(["story", "interests", "places", "sharing"] as const).map((key) => (
						<section key={key} aria-labelledby={`${key}-title`}>
							<h2 id={`${key}-title`} className="mb-5 text-3xl font-semibold">
								{t(`${key}.title`)}
							</h2>
							<div className="space-y-5 text-foreground-secondary">
								{(t.raw(`${key}.paragraphs`) as string[]).map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</div>
							{key === "sharing" && (
								<TextLink href={`/${locale}/blog`} className="mt-4">
									{t("readBlog")}
								</TextLink>
							)}
						</section>
					))}
				</div>
			</div>

			<Process />

			<Stack />

			<PageSection id="together" title={t("together.title")}>
				<div className="max-w-[720px] space-y-5 text-lg text-foreground-secondary">
					<p>{t("together.text")}</p>
					<p className="font-medium text-foreground">{t("together.closing")}</p>
				</div>
			</PageSection>
		</PageShell>
	);
}
