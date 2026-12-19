import { useTranslations } from "next-intl";
import StatBlock from "@/components/ui/StatBlock";
import { stats } from "@/data/profile";

export default function QuickProof() {
	const t = useTranslations("stats");
	return (
		<section aria-label={t("label")} className="border-t border-border">
			<dl className="page-container grid md:grid-cols-3">
				{stats.map(({ key, value }) => (
					<StatBlock key={key} value={value} label={t(key)} />
				))}
			</dl>
		</section>
	);
}
