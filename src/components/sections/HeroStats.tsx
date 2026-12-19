import { useTranslations } from "next-intl";
import { stats } from "@/data/profile";

/** Key figures under the headline: rows on phones, columns split by borders from `sm`. */
export default function HeroStats() {
	const t = useTranslations("stats");

	return (
		<dl className="grid gap-3 sm:flex sm:gap-0">
			{stats.map(({ key, value }) => (
				<div
					key={key}
					className="flex flex-row-reverse items-baseline justify-end gap-4 sm:flex-col-reverse sm:items-start sm:gap-2 sm:border-l sm:border-border sm:px-6 sm:first:border-l-0 sm:first:pl-0"
				>
					<dt className="eyebrow">{t(key)}</dt>
					<dd className="w-16 text-3xl font-semibold sm:w-auto sm:text-5xl">{value}</dd>
				</div>
			))}
		</dl>
	);
}
