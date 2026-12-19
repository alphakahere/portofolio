import { useTranslations } from "next-intl";
import Section from "./Section";
import TimelineItem from "@/components/ui/TimelineItem";
import { experience } from "@/data/profile";

export default function Experience() {
	const t = useTranslations("experience");
	return (
		<Section id="experience" title={t("title")}>
			<ol className="border-b border-border">
				{experience.map(({ key, start, stack }) => (
					<TimelineItem
						key={key}
						dates={`${start ?? t("unknownYear")} – ${t("present")}`}
						role={t(`items.${key}.role`)}
						text={t(`items.${key}.text`)}
						stack={stack}
					/>
				))}
			</ol>
		</Section>
	);
}
