import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/components/ui/Button";

type Props = { title: string; children: ReactNode };

/** Inner page: h1, content, then a link to the homepage contact section. */
export default function PageShell({ title, children }: Props) {
	const t = useTranslations("hero");
	const locale = useLocale();

	return (
		<div className="page-container pb-16 pt-12 md:pb-[88px] md:pt-20">
			<h1 className="mb-12 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] md:mb-16 md:text-7xl">
				{title}
			</h1>
			{children}
			<Button href={`/${locale}#contact`} className="mt-14 md:mt-20">
				{t("secondaryCta")}
			</Button>
		</div>
	);
}
