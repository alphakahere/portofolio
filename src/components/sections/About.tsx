import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import { ventures } from "@/data/profile";
import { projects } from "@/data/projects";

export default function About() {
	const t = useTranslations("about");
	return (
		<section id="about" aria-labelledby="about-title" className="section">
			<div className="page-container">
				<Reveal>
					<div className="grid gap-12 md:grid-cols-2 md:gap-16">
						<div>
							<h2 id="about-title" className="mb-6 text-4xl font-semibold">
								{t("title")}
							</h2>
							<p className="max-w-[520px] text-lg text-foreground-secondary">{t("text")}</p>
						</div>
						<div>
							<h3 className="eyebrow mb-4">{t("venturesTitle")}</h3>
							<ul className="border-b border-border">
								{ventures.map((slug) => (
									<li
										key={slug}
										className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-border py-4"
									>
										<span>{projects.find((p) => p.slug === slug)?.name}</span>
										<span className="font-mono text-[13px] text-foreground-muted">
											{t(`ventures.${slug}`)}
										</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
