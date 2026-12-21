/** "2024-09" → "sept. 2024" / "Sep 2024"; "2024" stays a year. `null` shows the unknown label, "present" the present label. */
function formatDate(value: string | null, locale: string, labels: { present: string; unknown: string }) {
	if (value === null) return labels.unknown;
	if (value === "present") return labels.present;
	const [year, month] = value.split("-").map(Number);
	if (!month) return String(year);
	return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
		new Date(Date.UTC(year, month - 1)),
	);
}

export function formatPeriod(
	start: string | null,
	end: string | null,
	locale: string,
	labels: { present: string; unknown: string },
) {
	return `${formatDate(start, locale, labels)} – ${formatDate(end, locale, labels)}`;
}
