import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ContactMap from "@/components/map/ContactMap";
import ContactForm from "./ContactForm";
import { site } from "@/data/site";

const socials = [
	{ label: "WhatsApp", href: site.whatsapp },
	{ label: "LinkedIn", href: site.linkedin },
	{ label: "GitHub", href: site.github },
];

export default function Contact() {
	const t = useTranslations("contact");
	const f = useTranslations("contact.form");

	return (
		<section
			id="contact"
			aria-labelledby="contact-title"
			className="relative overflow-hidden border-t border-border py-24 md:py-[120px]"
		>
			<ContactMap />
			<div className="page-container relative">
				<Reveal>
					<div className="text-center">
						<h2
							id="contact-title"
							className="text-[40px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl"
						>
							{t("title")}
						</h2>
						<Button href={`mailto:${site.email}`} className="mt-10">
							{site.email}
						</Button>
						<ul className="mt-5 flex flex-wrap justify-center gap-x-7 font-mono text-[13px] text-foreground-secondary">
							{socials.map(({ label, href }) => (
								<li key={label} className="flex min-h-[44px] items-center">
									{href ? (
										<a
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex min-h-[44px] items-center underline underline-offset-4 transition-colors hover:text-accent"
										>
											{label}
										</a>
									) : (
										t("whatsappMissing")
									)}
								</li>
							))}
						</ul>
					</div>
					<ContactForm
						email={site.email}
						labels={{
							name: f("name"),
							message: f("message"),
							submit: f("submit"),
							hint: f("hint"),
							subject: f("subject", { name: "{name}" }),
						}}
					/>
				</Reveal>
			</div>
		</section>
	);
}
