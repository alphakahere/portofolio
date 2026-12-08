import { useTranslations } from "next-intl";
import ButtonLink from "@/components/ui/Button";
import { site } from "@/data/site";

export default function ContactCTA() {
	const t = useTranslations("contact");

	return (
		<section id="contact" aria-labelledby="contact-title" className="section">
			<div className="page-container">
				<div className="rounded-xl border border-border bg-surface px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
					<div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
						<div>
							<p className="eyebrow mb-4">{t("eyebrow")}</p>
							<h2 id="contact-title" className="mb-3 font-serif text-3xl text-foreground md:text-4xl">
								{t("title")}
							</h2>
							<p className="max-w-lg text-foreground/80">{t("text")}</p>
						</div>
						<ButtonLink href={`mailto:${site.email}`} className="self-start md:self-center">
							{t("cta")}
						</ButtonLink>
					</div>
				</div>
			</div>
		</section>
	);
}
