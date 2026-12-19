import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { iconProps, socials } from "./SocialLinks";
import { site } from "@/data/site";

const link =
	"group inline-flex min-h-[44px] items-center gap-3 text-[15px] font-medium transition-colors hover:text-accent";
const iconStyle =
	"flex w-5 shrink-0 justify-center text-foreground-muted transition-colors group-hover:text-accent";

/** Labelled social profiles, then the email address. */
export default function ContactLinks({ className = "" }: { className?: string }) {
	const t = useTranslations("about");

	return (
		<div className={className}>
			<h2 className="eyebrow mb-2">{t("follow")}</h2>
			<ul className="grid grid-cols-2 gap-x-4">
				{socials.map(({ label, href, icon }) => (
					<li key={label}>
						<a href={href} target="_blank" rel="noopener noreferrer" className={link}>
							<span className={iconStyle}>{icon}</span>
							{label}
						</a>
					</li>
				))}
			</ul>
			<div className="mt-3 border-t border-border pt-3">
				<a href={`mailto:${site.email}`} className={link}>
					<span className={iconStyle}>
						<Mail {...iconProps} />
					</span>
					{site.email}
				</a>
			</div>
		</div>
	);
}
