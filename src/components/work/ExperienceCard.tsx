import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDown, Briefcase } from "lucide-react";
import Button from "@/components/ui/Button";
import { experience } from "@/data/profile";
import { site } from "@/data/site";
import { formatPeriod } from "@/lib/period";

/** Short work history beside the homepage projects. Rows open their entry on /experience. */
export default function ExperienceCard() {
	const t = useTranslations("experience");
	const locale = useLocale();

	return (
		<aside
			aria-labelledby="experience-card-title"
			className="rounded-md border border-border p-5 md:p-6"
		>
			<div className="mb-4 flex items-center gap-3">
				<Briefcase
					size={20}
					strokeWidth={1.6}
					aria-hidden="true"
					className="text-foreground-muted"
				/>
				<h3 id="experience-card-title" className="text-base font-semibold">
					{t("title")}
				</h3>
			</div>

			<ul className="-mx-2 mb-5">
				{experience.map(({ key, company, start, end }) => (
					<li key={key}>
						<Link
							href={`/${locale}/experience#${key}`}
							className="group flex items-center gap-4 rounded-sm p-2 py-3 transition-colors duration-200 hover:bg-surface"
						>
							<span
								aria-hidden="true"
								className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill border border-border font-mono text-sm text-foreground-secondary"
							>
								{company.charAt(0)}
							</span>
							<span className="min-w-0 flex-1">
								<span className="block font-semibold transition-colors duration-200 group-hover:text-accent">
									{company}
								</span>
								<span className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-foreground-secondary">
									{t(`items.${key}.role`)}
									<span className="ml-auto whitespace-nowrap font-mono text-xs text-foreground-muted">
										{formatPeriod(start, end, locale, {
											present: t("present"),
											unknown: t("unknownYear"),
										})}
									</span>
								</span>
							</span>
						</Link>
					</li>
				))}
			</ul>

			<div className="grid gap-2">
				<Button href={`/${locale}/experience`} variant="secondary" className="justify-between">
					{t("explore")} <span aria-hidden="true">→</span>
				</Button>
				{site.cv && (
					<a
						href={site.cv}
						download
						className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-surface px-[22px] text-[15px] font-medium transition-colors duration-200 hover:bg-border"
					>
						{t("downloadCv")} <ArrowDown size={16} aria-hidden="true" />
					</a>
				)}
			</div>
		</aside>
	);
}
