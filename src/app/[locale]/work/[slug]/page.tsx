import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Badge, TagList } from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import ProjectLogo from "@/components/work/ProjectLogo";
import { projects, type ProjectImage } from "@/data/projects";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { locale: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params: { locale, slug } }: Props): Metadata {
	const project = projects.find((p) => p.slug === slug);
	if (!project) return {};
	return pageMetadata({
		locale,
		path: `/work/${slug}`,
		title: project.name,
		description: project.pitch[locale],
		type: "article",
	});
}

/** A titled part of the case study: mono eyebrow heading, then content. */
function Part({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="mt-14">
			<h2 className="eyebrow">{title}</h2>
			<div className="mt-5">{children}</div>
		</section>
	);
}

function Figure({ image, locale, sizes }: { image: ProjectImage; locale: Locale; sizes: string }) {
	return (
		<figure>
			<Image
				src={image.src}
				width={image.width}
				height={image.height}
				alt={image.alt[locale]}
				sizes={sizes}
				className="h-auto w-full rounded-md border border-border"
			/>
			{image.caption && (
				<figcaption className="mt-3 text-sm text-foreground-muted">
					{image.caption[locale]}
				</figcaption>
			)}
		</figure>
	);
}

export default async function CaseStudy({ params: { locale, slug } }: Props) {
	unstable_setRequestLocale(locale);
	const position = projects.findIndex((p) => p.slug === slug);
	if (position === -1) notFound();
	const project = projects[position];
	const next = projects[(position + 1) % projects.length];
	const t = await getTranslations("case");
	const w = await getTranslations("work");
	const host = project.url ? new URL(project.url).hostname : null;

	return (
		<article>
			<div className="page-container max-w-[920px] pb-16 pt-10 md:pb-[88px] md:pt-16">
				<Link
					href={`/${locale}/work`}
					className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-foreground-muted transition-colors hover:text-foreground"
				>
					<span aria-hidden="true">←</span> {t("back")}
				</Link>

				<header className="mt-6">
					<div className="flex items-center gap-5">
						<ProjectLogo project={project} large />
						<div className="min-w-0">
							<h1 className="text-4xl font-semibold">{project.name}</h1>
							<div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
								<p className="text-[15px] text-foreground-secondary">{project.role[locale]}</p>
								{project.clientWork && <Badge>{w("clientWork")}</Badge>}
								{project.status && <Badge>{project.status[locale]}</Badge>}
							</div>
						</div>
					</div>
					<p className="mt-6 text-lg text-foreground-secondary">{project.pitch[locale]}</p>
					<div className="mt-5">
						<TagList items={project.rowStack} />
					</div>
					{project.url && (
						<a
							href={project.url}
							className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-foreground transition-colors hover:text-accent"
						>
							<ArrowUpRight aria-hidden="true" className="h-4 w-4 text-foreground-muted" />
							{host}
						</a>
					)}
				</header>

				<div className="mt-10 border-t border-border" />

				<Part title={t("about")}>
					<div className="space-y-4 text-lg text-foreground-secondary">
						<p>{project.problem[locale]}</p>
						{project.solo && project.contribution && <p>{project.contribution[locale]}</p>}
					</div>
				</Part>

				<Part title={t("features")}>
					<ul className="space-y-4">
						{project.features.map(({ title, text }) => (
							<li key={title.en} className="flex gap-3">
								<Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />
								<p className="text-foreground-secondary">
									<span className="font-medium text-foreground">{title[locale]}</span>
									{" · "}
									{text[locale]}
								</p>
							</li>
						))}
					</ul>
				</Part>

				{project.metrics.length > 0 && (
					<Part title={t("result")}>
						<dl className="grid gap-3 sm:grid-cols-2">
							{project.metrics.map(({ value, label }, i) => (
								<div
									key={i}
									className="flex flex-col-reverse justify-end gap-2 rounded-md border border-border p-5"
								>
									<dt className="text-sm text-foreground-muted">{label[locale]}</dt>
									<dd className="text-4xl font-semibold text-foreground">{value}</dd>
								</div>
							))}
						</dl>
					</Part>
				)}

				{project.screenshots.length > 0 && (
					<Part title={t("screens")}>
						<div className="grid gap-10">
							{project.screenshots.map((image) => (
								<Figure
									key={image.src}
									image={image}
									locale={locale}
									sizes="(min-width: 920px) 856px, 100vw"
								/>
							))}
						</div>
					</Part>
				)}

				{!project.solo && project.contribution && (
					<Part title={t("contribution")}>
						<p className="text-lg text-foreground-secondary">{project.contribution[locale]}</p>
					</Part>
				)}

				{(project.decisions.length > 0 || project.diagram) && (
					<Part title={t("decisions")}>
						<ul className="space-y-3 text-foreground-secondary">
							{project.decisions.map((decision) => (
								<li key={decision.en} className="flex gap-3">
									<span
										aria-hidden="true"
										className="mt-[0.7em] h-1 w-1 shrink-0 rounded-pill bg-foreground-muted"
									/>
									<p>{decision[locale]}</p>
								</li>
							))}
						</ul>
						{project.diagram && (
							<div className="mt-8">
								<Figure
									image={project.diagram}
									locale={locale}
									sizes="(min-width: 920px) 856px, 100vw"
								/>
							</div>
						)}
					</Part>
				)}

				<Part title={t("stack")}>
					<TagList items={project.stack} />
				</Part>

				{project.url && (
					<div className="mt-14">
						<Button href={project.url} variant="secondary" className="gap-2">
							<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
							{t("visit")}
						</Button>
					</div>
				)}
			</div>

			<Link
				href={`/${locale}/work/${next.slug}`}
				className="group block transition-colors hover:bg-surface"
			>
				<div className="page-container flex items-end justify-between gap-6 py-12 md:py-16">
					<div>
						<p className="eyebrow mb-3">{t("next")}</p>
						<p className="text-4xl font-semibold">{next.name}</p>
					</div>
					<span
						aria-hidden="true"
						className="font-mono text-3xl text-foreground-secondary transition-colors group-hover:text-accent"
					>
						→
					</span>
				</div>
			</Link>
		</article>
	);
}
