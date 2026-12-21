import { useLocale, useTranslations } from "next-intl";
import Section from "./Section";
import TextLink from "@/components/ui/TextLink";
import { services } from "@/data/profile";

export default function Services() {
	const t = useTranslations("services");
	const locale = useLocale();

	return (
		<Section id="services" title={t("title")} intro={t("intro")}>
			<ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
				{services.map((key, i) => (
					<li key={key}>
						<span aria-hidden="true" className="eyebrow">
							0{i + 1}
						</span>
						<h3 className="mb-2 mt-3 text-xl font-semibold">{t(`items.${key}.title`)}</h3>
						<p className="text-foreground-secondary">{t(`items.${key}.text`)}</p>
					</li>
				))}
			</ol>
			<TextLink href={`/${locale}#contact`} className="mt-8">
				{t("link")}
			</TextLink>
		</Section>
	);
}
