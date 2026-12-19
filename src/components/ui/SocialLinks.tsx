import { useTranslations } from "next-intl";
import { Github, Instagram, Linkedin } from "lucide-react";
import { site } from "@/data/site";

/** Lucide has no X logo (its `X` icon is a close cross). */
function XLogo() {
	return (
		<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
			<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
		</svg>
	);
}

const iconProps = { size: 18, strokeWidth: 1.6, "aria-hidden": true } as const;

const socials = [
	{ label: "LinkedIn", href: site.linkedin, icon: <Linkedin {...iconProps} /> },
	{ label: "GitHub", href: site.github, icon: <Github {...iconProps} /> },
	{ label: "Instagram", href: site.instagram, icon: <Instagram {...iconProps} /> },
	{ label: "X", href: site.x, icon: <XLogo /> },
];

/** Round icon links. A profile without a URL shows as a dashed, inert placeholder. */
export default function SocialLinks() {
	const t = useTranslations("hero");

	return (
		<ul aria-label={t("socialLabel")} className="flex flex-wrap gap-2">
			{socials.map(({ label, href, icon }) => (
				<li key={label}>
					{href ? (
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="icon-button icon-button-full"
						>
							{icon}
						</a>
					) : (
						<span
							title={`${label} [URL]`}
							className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-dashed border-border text-foreground-muted"
						>
							{icon}
							<span className="sr-only">{label} [URL]</span>
						</span>
					)}
				</li>
			))}
		</ul>
	);
}
