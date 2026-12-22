import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/components/ui/Button";

type Props = {
	/** Omit when the page renders its own h1 (About). */
	title?: string;
	intro?: string;
	children: ReactNode;
};

/** Inner page: h1, optional intro, content, then a link to the homepage contact section. */
export default function PageShell({ title, intro, children }: Props) {
	const t = useTranslations("hero");
	const locale = useLocale();

	return (
		<div className="page-container pb-16 pt-12 md:pb-[88px] md:pt-20">
			{title && (
				<header className="mb-12 md:mb-16">
					<h1 className="text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-7xl">
						{title}
					</h1>
					{intro && (
						<p className="mt-6 max-w-[640px] text-lg text-foreground-secondary md:text-[20px]">{intro}</p>
					)}
				</header>
			)}
			{children}
			<Button href={`/${locale}#contact`} className="mt-14 md:mt-20">
				{t("secondaryCta")}
			</Button>
		</div>
	);
}
