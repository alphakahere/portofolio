import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { TagList } from "@/components/ui/Tag";
import ProjectCard from "@/components/work/ProjectCard";
import { experience } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { formatPeriod } from "@/lib/period";

type Props = { params: { locale: Locale; key: string } };

export const dynamicParams = false;

export function generateStaticParams() {
	return experience.map(({ key }) => ({ key }));
}

export async function generateMetadata({ params: { locale, key } }: Props): Promise<Metadata> {
	const job = experience.find((j) => j.key === key);
	if (!job) return {};
	const t = await getTranslations({ locale, namespace: "experience" });
	return pageMetadata({
		locale,
		path: `/experience/${key}`,
		title: `${t(`items.${job.key}.role`)} · ${job.company}`,
		description: t(`items.${job.key}.text`),
	});
}

/** A titled part of the page: mono eyebrow heading, then content (same as the case studies). */
function Part({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="mt-14">
			<h2 className="eyebrow">{title}</h2>
			<div className="mt-5">{children}</div>
		</section>
	);
}

export default async function ExperienceDetail({ params: { locale, key } }: Props) {
	unstable_setRequestLocale(locale);
	const position = experience.findIndex((j) => j.key === key);
	if (position === -1) notFound();
	const job = experience[position];
	const next = experience[(position + 1) % experience.length];
	const t = await getTranslations("experience");
	const missions = t.raw(`items.${job.key}.missions`) as string[];
	const related = projects.filter((p) => (job.projects as readonly string[]).includes(p.slug));
	const period = formatPeriod(job.start, job.end, locale, {
		present: t("present"),
		unknown: t("unknownYear"),
	});

	return (
		<article>
			<div className="page-container max-w-[920px] pb-16 pt-10 md:pb-[88px] md:pt-16">
				<Link
					href={`/${locale}/experience`}
					className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-foreground-muted transition-colors hover:text-foreground"
				>
					<span aria-hidden="true">←</span> {t("detail.back")}
				</Link>

				<header className="mt-6">
					<div className="flex items-center gap-5">
						<span
							aria-hidden="true"
							className="flex h-16 w-16 shrink-0 items-center justify-center rounded-pill border border-border font-mono text-xl text-foreground-secondary"
						>
							{job.company.charAt(0)}
						</span>
						<div className="min-w-0">
							<h1 className="text-4xl font-semibold">{job.company}</h1>
							<p className="mt-2 text-[15px] text-foreground-secondary">{t(`items.${job.key}.role`)}</p>
						</div>
					</div>
					<p className="mt-6 font-mono text-[13px] text-foreground-muted">{period}</p>
					<p className="mt-3 text-lg text-foreground-secondary">{t(`items.${job.key}.text`)}</p>
				</header>

				<div className="mt-10 border-t border-border" />

				<Part title={t("detail.missions")}>
					<ul className="space-y-4">
						{missions.map((mission) => (
							<li key={mission} className="flex gap-3">
								<Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />
								<p className="text-foreground-secondary">{mission}</p>
							</li>
						))}
					</ul>
				</Part>

				{related.length > 0 && (
					<Part title={t("detail.projects")}>
						<ul className="grid gap-4 sm:grid-cols-2">
							{related.map((project) => (
								<li key={project.slug}>
									<ProjectCard project={project} />
								</li>
							))}
						</ul>
					</Part>
				)}

				<Part title={t("detail.stack")}>
					<TagList items={job.stack} />
				</Part>
			</div>

			{next.key !== job.key && (
				<Link
					href={`/${locale}/experience/${next.key}`}
					className="group block transition-colors hover:bg-surface"
				>
					<div className="page-container flex items-end justify-between gap-6 py-12 md:py-16">
						<div>
							<p className="eyebrow mb-3">{t("detail.next")}</p>
							<p className="text-4xl font-semibold">{next.company}</p>
						</div>
						<span
							aria-hidden="true"
							className="font-mono text-3xl text-foreground-secondary transition-colors group-hover:text-accent"
						>
							→
						</span>
					</div>
				</Link>
			)}
		</article>
	);
}
