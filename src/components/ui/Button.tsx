import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
	"inline-flex min-h-[44px] items-center justify-center rounded-sm px-[22px] py-3 text-center text-[15px] font-medium leading-tight transition-colors";

const variants: Record<Variant, string> = {
	primary: "bg-accent-solid text-on-accent hover:bg-accent-solid-hover",
	secondary: "border border-border text-foreground hover:border-accent",
};

type Common = { children: ReactNode; variant?: Variant; className?: string };
type Props = Common &
	(
		| { href: string }
		| ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>)
	);

/** Renders a link when `href` is set, a `<button>` otherwise. */
export default function Button({ children, variant = "primary", className = "", ...rest }: Props) {
	const classes = `${base} ${variants[variant]} ${className}`;

	if (rest.href !== undefined) {
		return rest.href.startsWith("/") ? (
			<Link href={rest.href} className={classes}>
				{children}
			</Link>
		) : (
			<a href={rest.href} className={classes}>
				{children}
			</a>
		);
	}
	return (
		<button type="button" {...rest} className={classes}>
			{children}
		</button>
	);
}
