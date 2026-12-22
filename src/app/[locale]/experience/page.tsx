import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import ProductText from "@/components/ui/ProductText";
import TimelineItem from "@/components/ui/TimelineItem";
import JobSteps from "@/components/work/JobSteps";
import { experience } from "@/data/profile";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { formatPeriod } from "@/lib/period";

type Props = { params: { locale: Locale } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "experience" });
	return pageMetadata({
		locale,
		path: "/experience",
		title: t("title"),
		description: t("metaDescription"),
	});
}

export default async function ExperiencePage({ params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("experience");

	return (
		<PageShell title={t("title")} intro={t("intro")}>
			<ol className="border-b border-border">
				{experience.map(({ key, company, location, start, end, stack, products, steps }) => (
					<TimelineItem
						key={key}
						id={key}
						dates={formatPeriod(start, end, locale, {
							present: t("present"),
							unknown: t("unknownYear"),
						})}
						place={location?.[locale] ?? t("unknownPlace")}
						role={`${t(`items.${key}.role`)} · ${company}`}
						text={
							<ProductText
								text={t(`items.${key}.text`)}
								products={products.map((p) => ({
									name: p.name[locale],
									url: p.url,
									description: p.description[locale],
								}))}
								internalLabel={t("detail.internal")}
							/>
						}
						extra={
							steps.length > 1 && (
								<JobSteps
									compact
									steps={steps.map((step) => ({
										title: step.title[locale],
										period: formatPeriod(step.start, step.end, locale, {
											present: t("present"),
											unknown: t("unknownYear"),
										}),
									}))}
								/>
							)
						}
						stack={stack}
						href={`/${locale}/experience/${key}`}
						moreLabel={t("detail.more")}
					/>
				))}
			</ol>
		</PageShell>
	);
}
