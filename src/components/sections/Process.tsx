import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";

type Step = { title: string; summary: string; text: string[] };

/**
 * About page, "How I work": five numbered principles on a timeline, horizontal from `lg` (a line
 * across the top of the columns) and vertical below, then the philosophy line.
 */
export default async function Process() {
	const t = await getTranslations("about.process");
	const intro = t.raw("intro") as string[];
	const steps = t.raw("steps") as Step[];

	return (
		<PageSection id="process" title={t("title")}>
			<div className="max-w-[720px] space-y-5 text-lg text-foreground-secondary">
				{intro.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>

			<ol className="mt-12 grid lg:grid-cols-5 lg:gap-8">
				{steps.map((step, i) => (
					<li
						key={step.title}
						className="relative ml-[4px] border-l border-border pb-10 pl-6 last:pb-0 lg:ml-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-8"
					>
						<span
							aria-hidden="true"
							className="absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-pill border border-foreground-muted bg-background lg:-top-[5px] lg:left-0"
						/>
						<p className="font-mono text-[13px] text-foreground-muted">{String(i + 1).padStart(2, "0")}</p>
						<h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
						<p className="mt-1 text-[15px] text-foreground">{step.summary}</p>
						<div className="mt-3 space-y-3 text-[15px] text-foreground-secondary">
							{step.text.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</li>
				))}
			</ol>

			<div className="mt-14 max-w-[720px]">
				<h3 className="eyebrow">{t("philosophyTitle")}</h3>
				<p className="mt-4 text-lg text-foreground md:text-[20px]">{t("philosophy")}</p>
			</div>
		</PageSection>
	);
}
