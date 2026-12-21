import type { Localized } from "./site";

/** An image with its size, for `next/image`. `alt` describes it; `caption` is shown under it. */
export interface ProjectImage {
	src: string;
	width: number;
	height: number;
	alt: Localized;
	caption?: Localized;
}

/** Content model: docs/DESIGN_SYSTEM.md §8. Text in [brackets] is a visible placeholder. */
export interface Project {
	slug: "scanifood" | "endam" | "visitguinea";
	name: string;
	/** `tile`: show on white, for dark artwork. `null` = no file yet, shown as a dashed initial. */
	logo: { src: string; width: number; height: number; tile?: boolean } | null;
	clientWork: boolean;
	stack: readonly string[];
	/** Positioning tags (domain, kind of work, platforms: Web, PWA, iOS…) for the homepage row, project card and case study. */
	rowStack: readonly string[];
	/** Where the product stands (live, delivered…). `null` = not shown. */
	status: Localized | null;
	/** Public site. `null` = not shown. */
	url: string | null;
	role: Localized;
	pitch: Localized;
	/** Case study, Context: the business need. */
	problem: Localized;
	/** Case study, Solution: 3–4 main features. */
	features: readonly { title: Localized; text: Localized }[];
	/** Case study, Screens: real interfaces only. The section is hidden while the list is empty. */
	screenshots: readonly ProjectImage[];
	/** What you built, and a challenge. Its own "My contribution" part, or the end of About when `solo`. */
	contribution: Localized;
	/** Built alone: no separate "My contribution" part. */
	solo: boolean;
	decisions: readonly Localized[];
	/** Hidden while `null`. */
	diagram: ProjectImage | null;
	metrics: readonly { value: string; label: Localized }[];
}

const tbdProblem: Localized = {
	en: "[Two or three lines: who has the problem, and what it costs them today.]",
	fr: "[Deux ou trois lignes : qui rencontre le problème, et ce qu’il coûte aujourd’hui.]",
};
const tbdContribution: Localized = {
	en: "[Two or three lines: the parts you built yourself, and one challenge you solved.]",
	fr: "[Deux ou trois lignes : les parties que vous avez développées, et un défi que vous avez relevé.]",
};
const tbdDecision: Localized = {
	en: "[One technical decision, and why.]",
	fr: "[Un choix technique, et pourquoi.]",
};
const tbdMetric = { value: "[X]", label: { en: "[metric]", fr: "[indicateur]" } } as const;

export const projects: readonly Project[] = [
	{
		slug: "visitguinea",
		name: "VisitGuinea",
		logo: { src: "/images/logos/visitguinea.svg", width: 48, height: 48 },
		clientWork: false,
		stack: ["Next.js", "NestJS", "PostgreSQL", "PostGIS", "Prisma", "Redis", "Leaflet", "Socket.IO", "Docker"],
		rowStack: ["Product Building", "Marketplace", "Fullstack", "Web", "PWA"],
		status: null,
		url: "https://visit-guinea.com",
		role: { en: "Founder · product + engineering", fr: "Fondateur · produit + ingénierie" },
		pitch: {
			en: "A platform to explore Guinea and connect travelers with tourism providers.",
			fr: "Une plateforme pour découvrir la Guinée et faciliter la mise en relation entre voyageurs et prestataires touristiques.",
		},
		problem: {
			en: "Travelers who want to visit Guinea find little reliable information about its sites, and the local guides, agencies and accommodations who could take them around are hard to reach. Outside Conakry, mobile networks are often weak.",
			fr: "Les voyageurs qui veulent découvrir la Guinée trouvent peu d’informations fiables sur ses sites, et les guides, agences et hébergements locaux qui pourraient les accueillir sont difficiles à joindre. Hors de Conakry, le réseau mobile est souvent faible.",
		},
		features: [
			{
				title: { en: "Map of the country", fr: "Carte du pays" },
				text: {
					en: "Sites by region on an interactive map with filters, plus excursions, events, restaurants and accommodations.",
					fr: "Les sites par région sur une carte interactive avec filtres, ainsi que les excursions, événements, restaurants et hébergements.",
				},
			},
			{
				title: { en: "Verified providers", fr: "Prestataires vérifiés" },
				text: {
					en: "Guides, travel agencies and accommodations in one directory, checked by an admin, with a licence badge for agencies.",
					fr: "Guides, agences de voyage et hébergements dans un même annuaire, vérifiés par un administrateur, avec un badge de licence pour les agences.",
				},
			},
			{
				title: { en: "Quotes, bookings, chat", fr: "Devis, réservations, messagerie" },
				text: {
					en: "Travelers request a quote, book an excursion or a departure, and talk to providers in real time.",
					fr: "Les voyageurs demandent un devis, réservent une excursion ou un départ, et échangent avec les prestataires en temps réel.",
				},
			},
			{
				title: { en: "Web and PWA, FR and EN", fr: "Web et PWA, FR et EN" },
				text: {
					en: "Installable on a phone, readable offline on pages already visited, with push notifications. Content is in French and English.",
					fr: "Installable sur le téléphone, lisible hors ligne sur les pages déjà consultées, avec notifications push. Les contenus sont en français et en anglais.",
				},
			},
		],
		screenshots: [],
		solo: true,
		contribution: {
			en: "I designed and built the product end to end: the Next.js site with its traveler, provider and admin spaces, the NestJS API (31 modules), the PostGIS data model and the Docker deployment, with a staging and a production server. The main challenge was keeping the site useful on weak networks, which led to the PWA: offline pages and a capped cache of the map tiles already viewed.",
			fr: "J’ai conçu et développé le produit de bout en bout : le site Next.js avec ses espaces voyageur, prestataire et administrateur, l’API NestJS (31 modules), le modèle de données PostGIS et le déploiement Docker, avec un serveur de préproduction et un de production. Le principal défi était de garder le site utile sur un réseau faible, d’où la PWA : pages hors ligne et cache limité des tuiles de carte déjà consultées.",
		},
		decisions: [
			{
				en: "PostGIS spatial queries: the map loads only the sites inside the visible area.",
				fr: "Requêtes spatiales PostGIS : la carte ne charge que les sites de la zone visible.",
			},
			{
				en: "Leaflet with OpenStreetMap tiles rather than Mapbox: no API token needed.",
				fr: "Leaflet avec les tuiles OpenStreetMap plutôt que Mapbox : aucun jeton d’API nécessaire.",
			},
			{
				en: "Quote requests without an account: a signed magic link gives the traveler access to their request.",
				fr: "Demandes de devis sans compte : un lien magique signé donne au voyageur l’accès à sa demande.",
			},
			{
				en: "French stays the source language. English is stored field by field in translation tables, drafted with OpenAI, and falls back to French when missing.",
				fr: "Le français reste la langue source. L’anglais est stocké champ par champ dans des tables de traduction, pré-rédigé avec OpenAI, et retombe sur le français quand il manque.",
			},
		],
		diagram: null,
		metrics: [
			{ value: "3", label: { en: "user spaces: traveler, provider, admin", fr: "espaces : voyageur, prestataire, admin" } },
			{ value: "2", label: { en: "languages, content included", fr: "langues, contenus compris" } },
		],
	},
	{
		slug: "scanifood",
		name: "Scanifood",
		logo: { src: "/images/logos/scanifood.png", width: 64, height: 64 },
		clientWork: false,
		stack: ["Symfony", "Next.js", "React"],
		rowStack: ["Product Building", "Restaurant Tech", "Fullstack", "POS", "QR Menu"],
		status: { en: "Live", fr: "En production" },
		url: null,
		role: { en: "Co-founder · COO → CTO", fr: "Cofondateur · COO → CTO" },
		pitch: {
			en: "Restaurant management software that centralizes sales, point-of-sale transactions and expenses, with digital menus accessible via QR code.",
			fr: "Logiciel de gestion de restaurant qui centralise les ventes, les caisses et les dépenses, avec des menus numériques accessibles par QR code.",
		},
		problem: tbdProblem,
		features: [
			{
				title: { en: "Sales", fr: "Ventes" },
				text: {
					en: "Every sale recorded in one place.",
					fr: "Toutes les ventes enregistrées au même endroit.",
				},
			},
			{
				title: { en: "Point of sale", fr: "Caisse" },
				text: {
					en: "Cash registers run from the same software, and keep working offline.",
					fr: "Les caisses tournent sur le même logiciel, et continuent de fonctionner hors ligne.",
				},
			},
			{
				title: { en: "Expenses", fr: "Dépenses" },
				text: {
					en: "Expenses tracked alongside sales.",
					fr: "Les dépenses suivies avec les ventes.",
				},
			},
			{
				title: { en: "QR code menus", fr: "Menus par QR code" },
				text: {
					en: "Customers open the menu by scanning a QR code.",
					fr: "Les clients consultent le menu en scannant un QR code.",
				},
			},
		],
		screenshots: [],
		solo: false,
		contribution: tbdContribution,
		decisions: [
			{
				en: "The point of sale is built on an offline-capable architecture.",
				fr: "La caisse repose sur une architecture capable de fonctionner hors ligne.",
			},
		],
		diagram: null,
		metrics: [{ value: "1", label: { en: "first client acquired", fr: "premier client acquis" } }, tbdMetric],
	},
	{
		// ⚠️ Publish only with the client's written approval. Keep partner names and financial data out,
		// screenshots included.
		slug: "endam",
		name: "ENDAM",
		logo: { src: "/images/logos/endam.webp", width: 80, height: 49, tile: true },
		clientWork: true,
		stack: ["Express", "Prisma", "PostgreSQL", "Redis", "React", "Mapbox"],
		rowStack: ["AgriTech", "Satellite Monitoring", "Geospatial", "Fullstack"],
		status: { en: "Phase 1 delivered", fr: "Phase 1 livrée" },
		url: null,
		role: { en: "Lead Developer", fr: "Lead Developer" },
		pitch: {
			en: "Agricultural management platform that combines satellite crop monitoring, on-site supervision and support for farmers by field agents, and the management of agricultural financing.",
			fr: "Plateforme de gestion agricole qui combine le suivi satellite des cultures, la supervision et l’accompagnement des producteurs par des agents, ainsi que la gestion des financements agricoles.",
		},
		problem: tbdProblem,
		features: [
			{
				title: { en: "Satellite monitoring", fr: "Suivi satellite" },
				text: {
					en: "Crops followed from satellite imagery: NDVI and soil moisture.",
					fr: "Les cultures suivies par imagerie satellite : NDVI et humidité des sols.",
				},
			},
			{
				title: { en: "Field agents", fr: "Agents de terrain" },
				text: {
					en: "Agents supervise and support farmers on the ground.",
					fr: "Des agents supervisent et accompagnent les producteurs sur le terrain.",
				},
			},
			{
				title: { en: "Financing", fr: "Financements" },
				text: {
					en: "Agricultural financing managed in the same platform.",
					fr: "Les financements agricoles gérés dans la même plateforme.",
				},
			},
			{
				title: { en: "Four roles", fr: "Quatre rôles" },
				text: {
					en: "One platform for producers, agronomists, aggregators and cooperative managers.",
					fr: "Une même plateforme pour les producteurs, agronomes, agrégateurs et responsables de coopérative.",
				},
			},
		],
		screenshots: [],
		solo: false,
		contribution: tbdContribution,
		decisions: [tbdDecision],
		diagram: null,
		metrics: [{ value: "4", label: { en: "user roles", fr: "rôles utilisateurs" } }, tbdMetric],
	},
];
