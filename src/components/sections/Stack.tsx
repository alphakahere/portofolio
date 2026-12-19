import { useTranslations } from "next-intl";
import PageSection from "@/components/layout/PageSection";
import { stackGroups } from "@/data/profile";
import { techIcons } from "@/data/tech-icons";

/** Technologies by area, as icon chips, on the About page. */
export default function Stack() {
	const t = useTranslations("stack");

	return (
		<PageSection id="stack" title={t("title")}>
			<div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
				{stackGroups.map(({ key, items }) => (
					<div key={key}>
						<h3 className="eyebrow mb-4">{t(`groups.${key}`)}</h3>
						<ul className="flex flex-wrap gap-2.5">
							{items.map((item) => (
								<li
									key={item}
									className="inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-surface px-3 text-sm font-medium"
								>
									<svg
										viewBox="0 0 24 24"
										width="16"
										height="16"
										fill="currentColor"
										aria-hidden="true"
										className="shrink-0 text-foreground-muted"
									>
										<path d={techIcons[item]} />
									</svg>
									{item}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</PageSection>
	);
}
