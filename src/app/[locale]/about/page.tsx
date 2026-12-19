import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import Stack from "@/components/sections/Stack";
import { ventures } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Locale } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { locale: Locale } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "about" });
	return pageMetadata({
		locale,
		path: "/about",
		title: t("title"),
		description: t("metaDescription"),
	});
}

export default async function AboutPage({ params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("about");

	return (
		<PageShell title={t("title")}>
			<div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
				<p className="max-w-[640px] text-lg text-foreground-secondary md:text-[20px]">
					{t("text")}
				</p>
				<section aria-labelledby="ventures-title">
					<h2 id="ventures-title" className="eyebrow mb-4">
						{t("venturesTitle")}
					</h2>
					<ul className="border-b border-border">
						{ventures.map((slug) => (
							<li key={slug} className="border-t border-border">
								<Link
									href={`/${locale}/work/${slug}`}
									className="group flex flex-wrap items-baseline justify-between gap-x-4 py-4"
								>
									<span className="transition-colors duration-200 group-hover:text-accent">
										{projects.find((p) => p.slug === slug)?.name}
									</span>
									<span className="font-mono text-[13px] text-foreground-muted">
										{t(`ventures.${slug}`)}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</section>
			</div>
			<Stack />
		</PageShell>
	);
}
