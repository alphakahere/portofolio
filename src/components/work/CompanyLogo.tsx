import Image from "next/image";

type Props = {
	company: string;
	logo: { src: string; tile?: boolean } | null;
	/** 40px in the homepage card, 64px in the job page header. */
	large?: boolean;
};

/** Company circle: the logo on `border` (white for `tile`), or the initial when there is none. Decorative: the name always follows. */
export default function CompanyLogo({ company, logo, large = false }: Props) {
	const size = large ? "h-16 w-16" : "h-10 w-10";
	if (!logo) {
		return (
			<span
				aria-hidden="true"
				className={`flex ${size} shrink-0 items-center justify-center rounded-pill border border-border font-mono ${large ? "text-xl" : "text-sm"} text-foreground-secondary`}
			>
				{company.charAt(0)}
			</span>
		);
	}
	return (
		<span className={`block ${size} shrink-0 rounded-pill border border-border ${logo.tile ? "bg-white" : "bg-border"} ${large ? "p-3" : "p-2"}`}>
			<span className="relative block h-full w-full">
				<Image src={logo.src} alt="" fill sizes={large ? "40px" : "24px"} className="object-contain" />
			</span>
		</span>
	);
}
