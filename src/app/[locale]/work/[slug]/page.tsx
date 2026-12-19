import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Badge, TagList } from "@/components/ui/Tag";
import StatBlock from "@/components/ui/StatBlock";
import { formatCoordinates, projects } from "@/data/projects";
import { site, type Locale } from "@/data/site";

type Props = { params: { locale: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params: { locale, slug } }: Props): Metadata {
	const project = projects.find((p) => p.slug === slug);
	if (!project) return {};
	const title = `${project.name} · ${site.name}`;
	const description = project.pitch[locale];
	const url = (l: Locale) => `${site.url}/${l}/work/${slug}`;
	return {
		title,
		description,
		alternates: { canonical: url(locale), languages: { en: url("en"), fr: url("fr") } },
		openGraph: {
			type: "article",
			locale: locale === "fr" ? "fr_FR" : "en_US",
			url: url(locale),
			title,
			description,
			siteName: site.name,
			images: [{ url: "/images/profile.png", alt: site.author }],
		},
		twitter: { card: "summary_large_image", title, description, images: ["/images/profile.png"] },
	};
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div>
			<dt className="eyebrow mb-2">{label}</dt>
			<dd className="text-sm text-foreground">{children}</dd>
		</div>
	);
}

function Block({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="border-t border-border">
			<div className="page-container grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:py-16">
				<h2 className="text-2xl font-semibold">{title}</h2>
				<div className="text-lg text-foreground-secondary">{children}</div>
			</div>
		</section>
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
	const e = await getTranslations("experience");

	return (
		<article>
			<header className="page-container pb-16 pt-10 md:pb-[88px] md:pt-16">
				<Link
					href={`/${locale}#work`}
					className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-foreground-muted transition-colors hover:text-foreground"
				>
					<span aria-hidden="true">←</span> {t("back")}
				</Link>
				<h1 className="mt-6 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-7xl">
					{project.name}
				</h1>
				<p className="mt-6 max-w-[640px] text-lg text-foreground-secondary md:text-[20px]">
					{project.pitch[locale]}
				</p>
				<dl className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
					<Meta label={t("role")}>{project.role[locale]}</Meta>
					<Meta label={t("year")}>{project.year ?? e("unknownYear")}</Meta>
					<Meta label={t("status")}>
						<Badge>{w(`status.${project.status ?? "unknown"}`)}</Badge>
					</Meta>
					<Meta label={t("location")}>
						{w(`places.${project.slug}`)}
						<span className="block font-mono text-xs text-foreground-muted">
							{formatCoordinates(project.coordinates)}
						</span>
					</Meta>
					<Meta label={t("stack")}>
						<TagList items={project.stack} />
					</Meta>
				</dl>
			</header>

			<Block title={t("problem")}>{project.problem[locale]}</Block>
			<Block title={t("approach")}>{project.approach[locale]}</Block>
			<Block title={t("decisions")}>
				<p>{project.highlight[locale]}</p>
				{/* TODO: replace with the architecture diagram */}
				<div className="mt-8 flex aspect-video items-center justify-center rounded-md border border-border bg-surface font-mono text-sm text-foreground-muted">
					{t("diagram")}
				</div>
			</Block>
			<Block title={t("result")}>
				<dl className="grid text-foreground md:grid-cols-2 md:[&>div]:py-0">
					{project.metrics.map(({ value, label }, i) => (
						<StatBlock key={i} value={value} label={label[locale]} />
					))}
				</dl>
			</Block>

			<Link
				href={`/${locale}/work/${next.slug}`}
				className="group block border-t border-border transition-colors hover:bg-surface"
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
