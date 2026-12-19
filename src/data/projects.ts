import type { Localized } from "./site";

export type ProjectStatus = "live" | "in-progress" | "beta" | "delivered";

/** Content model: docs/DESIGN_SYSTEM.md §8. Text in [brackets] is a visible placeholder. */
export interface Project {
	slug: "scanifood" | "endam" | "visitguinea";
	index: string;
	name: string;
	/** `tile`: show on white, for dark artwork. `null` = no file yet, shown as a dashed initial. */
	logo: { src: string; width: number; height: number; tile?: boolean } | null;
	/** `null` = to be confirmed, shown as [STATUS]. */
	status: ProjectStatus | null;
	clientWork: boolean;
	coordinates: { lat: number; lng: number };
	stack: readonly string[];
	/** Shorter list for the homepage row. */
	rowStack: readonly string[];
	/** `null` = unknown, shown as [YEAR]. */
	year: string | null;
	role: Localized;
	pitch: Localized;
	highlight: Localized;
	problem: Localized;
	approach: Localized;
	metrics: readonly { value: string; label: Localized }[];
}

const tbdProblem: Localized = {
	en: "[Two or three lines: who has the problem, and what it costs them today.]",
	fr: "[Deux ou trois lignes : qui rencontre le problème, et ce qu’il coûte aujourd’hui.]",
};
const tbdApproach: Localized = {
	en: "[Two or three lines: how the product was scoped, built and tested with users.]",
	fr: "[Deux ou trois lignes : comment le produit a été cadré, construit et testé avec les utilisateurs.]",
};
const tbdMetric = { value: "[X]", label: { en: "[metric]", fr: "[indicateur]" } } as const;

export const projects: readonly Project[] = [
	{
		slug: "scanifood",
		index: "01",
		name: "Scanifood",
		logo: null, // TODO: add the file to public/images/logos
		status: "live",
		clientWork: false,
		coordinates: { lat: 9.64, lng: -13.58 },
		stack: ["Symfony", "Next.js", "React"],
		rowStack: ["Symfony", "Next.js", "React"],
		year: null,
		role: { en: "Co-founder · COO → CTO", fr: "Cofondateur · COO → CTO" },
		pitch: {
			en: "Restaurant ordering and POS platform with an offline-capable architecture.",
			fr: "Plateforme de commande et de caisse pour restaurants, conçue pour fonctionner hors ligne.",
		},
		highlight: {
			en: "The point of sale is built on an offline-capable architecture.",
			fr: "La caisse repose sur une architecture capable de fonctionner hors ligne.",
		},
		problem: tbdProblem,
		approach: tbdApproach,
		metrics: [{ value: "1", label: { en: "first client acquired", fr: "premier client acquis" } }, tbdMetric],
	},
	{
		// ⚠️ Publish only with the client's written approval. Keep partner names and financial data out.
		slug: "endam",
		index: "02",
		name: "ENDAM",
		logo: { src: "/images/logos/endam.png", width: 164, height: 101, tile: true },
		status: "delivered",
		clientWork: true,
		coordinates: { lat: 14.69, lng: -17.44 },
		stack: ["Express", "Prisma", "PostgreSQL", "Redis", "React", "Mapbox"],
		rowStack: ["Express", "Prisma", "Mapbox"],
		year: null,
		role: { en: "Lead Developer", fr: "Lead Developer" },
		pitch: {
			en: "Agricultural management with satellite monitoring: NDVI, soil moisture, four user roles.",
			fr: "Gestion agricole avec suivi satellite : NDVI, humidité des sols, quatre rôles utilisateurs.",
		},
		highlight: {
			en: "One platform serves four roles: producer, agronomist, aggregator and cooperative manager.",
			fr: "Une même plateforme sert quatre rôles : producteur, agronome, agrégateur et responsable de coopérative.",
		},
		problem: tbdProblem,
		approach: tbdApproach,
		metrics: [{ value: "4", label: { en: "user roles", fr: "rôles utilisateurs" } }, tbdMetric],
	},
	{
		slug: "visitguinea",
		index: "03",
		name: "VisitGuinea",
		logo: { src: "/images/logos/visitguinea.svg", width: 48, height: 48 },
		status: null,
		clientWork: false,
		coordinates: { lat: 9.95, lng: -11.24 },
		stack: ["Next.js", "NestJS", "PostGIS", "Mapbox GL"],
		rowStack: ["NestJS", "PostGIS", "Mapbox GL"],
		year: null,
		role: { en: "Founder · product + engineering", fr: "Fondateur · produit + ingénierie" },
		pitch: {
			en: "A “living map” of Guinea: geospatial model for sites, agent zones and itineraries.",
			fr: "Une « carte vivante » de la Guinée : modèle géospatial des sites, zones d’agents et itinéraires.",
		},
		highlight: {
			en: "A single geospatial data model covers sites, agent zones and itineraries.",
			fr: "Un seul modèle de données géospatial couvre les sites, les zones d’agents et les itinéraires.",
		},
		problem: tbdProblem,
		approach: tbdApproach,
		metrics: [tbdMetric, tbdMetric],
	},
];

/** "9.64°N 13.58°W" */
export function formatCoordinates({ lat, lng }: { lat: number; lng: number }): string {
	const part = (value: number, positive: string, negative: string) =>
		`${Math.abs(value).toFixed(2)}°${value >= 0 ? positive : negative}`;
	return `${part(lat, "N", "S")} ${part(lng, "E", "W")}`;
}
