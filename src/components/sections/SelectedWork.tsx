import { useTranslations } from "next-intl";
import Section from "./Section";
import ExperienceCard from "@/components/work/ExperienceCard";
import ProjectRow from "@/components/work/ProjectRow";
import { projects } from "@/data/projects";

export default function SelectedWork() {
	const t = useTranslations("work");

	return (
		<Section id="work" title={t("title")}>
			<div className="grid items-start gap-12 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px] xl:gap-14">
				<div>
					{projects.map((project) => (
						<ProjectRow key={project.slug} project={project} />
					))}
				</div>
				<ExperienceCard />
			</div>
		</Section>
	);
}
