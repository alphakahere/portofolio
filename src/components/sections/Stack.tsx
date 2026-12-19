import { useTranslations } from "next-intl";
import PageSection from "@/components/layout/PageSection";
import { stackGroups } from "@/data/profile";

/** Technologies by area, on the About page. */
export default function Stack() {
	const t = useTranslations("stack");

	return (
		<PageSection id="stack" title={t("title")}>
			<div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
				{stackGroups.map(({ key, items }) => (
					<div key={key}>
						<h3 className="eyebrow mb-3">{t(`groups.${key}`)}</h3>
						<ul className="font-mono text-sm text-foreground-secondary">
							{items.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</PageSection>
	);
}
