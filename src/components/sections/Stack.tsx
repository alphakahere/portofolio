import { useTranslations } from "next-intl";
import PageSection from "@/components/layout/PageSection";
import TechFilter from "@/components/ui/TechFilter";
import { stackGroups } from "@/data/profile";
import { techIcons } from "@/data/tech-icons";

/** Technologies as icon chips with filters by area, on the About page. */
export default function Stack() {
	const t = useTranslations("stack");

	return (
		<PageSection id="stack" title={t("title")} intro={t("intro")}>
			<TechFilter
				label={t("filterLabel")}
				allLabel={t("all")}
				groups={stackGroups.map(({ key, items }) => ({
					key,
					label: t(`groups.${key}`),
					count: items.length,
				}))}
				items={stackGroups.flatMap(({ key, items }) =>
					items.map((name) => ({
						name,
						group: key,
						chip: (
							<>
								<svg
									viewBox="0 0 24 24"
									width="16"
									height="16"
									fill="currentColor"
									aria-hidden="true"
									className="shrink-0 text-foreground-muted"
								>
									<path d={techIcons[name]} />
								</svg>
								{name}
							</>
						),
					})),
				)}
			/>
		</PageSection>
	);
}
