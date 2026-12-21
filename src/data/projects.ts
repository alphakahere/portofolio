import type { Localized } from "./site";

/** Content model: docs/DESIGN_SYSTEM.md §8. Text in [brackets] is a visible placeholder. */
export interface Project {
	slug: "scanifood" | "endam" | "visitguinea";
	name: string;
	/** `tile`: show on white, for dark artwork. `null` = no file yet, shown as a dashed initial. */
	logo: { src: string; width: number; height: number; tile?: boolean } | null;
	clientWork: boolean;
	stack: readonly string[];
	/** Positioning tags (domain, kind of work, platforms) for the homepage row and project card. */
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
		slug: "visitguinea",
		name: "VisitGuinea",
		logo: { src: "/images/logos/visitguinea.svg", width: 48, height: 48 },
		clientWork: false,
		stack: ["Next.js", "NestJS", "PostGIS", "Mapbox GL"],
		rowStack: ["Product Building", "Marketplace", "Fullstack", "Web", "PWA"],
		year: null,
		role: { en: "Founder · product + engineering", fr: "Fondateur · produit + ingénierie" },
		pitch: {
			en: "A platform to explore Guinea and connect travelers with tourism providers.",
			fr: "Une plateforme pour découvrir la Guinée et faciliter la mise en relation entre voyageurs et prestataires touristiques.",
		},
		highlight: {
			en: "Travelers and tourism providers meet on the same platform, on the web or installed as a PWA.",
			fr: "Voyageurs et prestataires touristiques se retrouvent sur une même plateforme, sur le web ou installée en PWA.",
		},
		problem: tbdProblem,
		approach: tbdApproach,
		metrics: [tbdMetric, tbdMetric],
	},
	{
		slug: "scanifood",
		name: "Scanifood",
		logo: { src: "/images/logos/scanifood.png", width: 64, height: 64 },
		clientWork: false,
		stack: ["Symfony", "Next.js", "React"],
		rowStack: ["Product Building", "Restaurant Tech", "Fullstack", "POS", "QR Menu"],
		year: null,
		role: { en: "Co-founder · COO → CTO", fr: "Cofondateur · COO → CTO" },
		pitch: {
			en: "Restaurant management software that centralizes sales, point-of-sale transactions and expenses, with digital menus accessible via QR code.",
			fr: "Logiciel de gestion de restaurant qui centralise les ventes, les caisses et les dépenses, avec des menus numériques accessibles par QR code.",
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
		name: "ENDAM",
		logo: { src: "/images/logos/endam.webp", width: 80, height: 49, tile: true },
		clientWork: true,
		stack: ["Express", "Prisma", "PostgreSQL", "Redis", "React", "Mapbox"],
		rowStack: ["AgriTech", "Satellite Monitoring", "Geospatial", "Fullstack"],
		year: null,
		role: { en: "Lead Developer", fr: "Lead Developer" },
		pitch: {
			en: "Agricultural management platform that combines satellite crop monitoring, on-site supervision and support for farmers by field agents, and the management of agricultural financing.",
			fr: "Plateforme de gestion agricole qui combine le suivi satellite des cultures, la supervision et l’accompagnement des producteurs par des agents, ainsi que la gestion des financements agricoles.",
		},
		highlight: {
			en: "One platform serves four roles: producer, agronomist, aggregator and cooperative manager.",
			fr: "Une même plateforme sert quatre rôles : producteur, agronome, agrégateur et responsable de coopérative.",
		},
		problem: tbdProblem,
		approach: tbdApproach,
		metrics: [{ value: "4", label: { en: "user roles", fr: "rôles utilisateurs" } }, tbdMetric],
	},
];
