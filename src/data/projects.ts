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
	slug: "scanifood" | "endam" | "visitguinea" | "afimey-store" | "lvg-smart";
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
	/** Homepage row, project card and metadata. Not on the case study, where it would repeat `problem`. */
	pitch: Localized;
	/** Case study, Context: the business need. */
	problem: Localized;
	/** Case study, Solution: 3–4 main features. */
	features: readonly { title: Localized; text: Localized }[];
	/** Case study, Screens: real interfaces only. The section is hidden while the list is empty. */
	screenshots: readonly ProjectImage[];
	/** What you built, and a challenge. Its own "My contribution" part, or the end of About when `solo`. Hidden while `null`. */
	contribution: Localized | null;
	/** Built alone: no separate "My contribution" part. */
	solo: boolean;
	decisions: readonly Localized[];
	/** Hidden while `null`. */
	diagram: ProjectImage | null;
	/** Hidden while empty. */
	metrics: readonly { value: string; label: Localized }[];
}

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
		decisions: [],
		diagram: null,
		metrics: [
			{ value: "3", label: { en: "user spaces: traveler, provider, admin", fr: "espaces : voyageur, prestataire, admin" } },
			{ value: "2", label: { en: "languages, content included", fr: "langues, contenus compris" } },
		],
	},
	{
		slug: "scanifood",
		name: "ScaniFood",
		logo: { src: "/images/logos/scanifood.png", width: 64, height: 64 },
		clientWork: false,
		stack: ["React", "Next.js", "Symfony", "API Platform", "Mercure", "Docker"],
		rowStack: ["Product Building", "SaaS", "Restaurant Tech", "POS", "QR Menu"],
		status: { en: "Live", fr: "En production" },
		url: "https://scanifood.com",
		role: { en: "Co-founder · Frontend developer", fr: "Cofondateur · Développeur frontend" },
		pitch: {
			en: "Restaurant management SaaS that brings sales, cash registers, stock and expenses together, with QR code menus to order from a phone.",
			fr: "SaaS de gestion de restaurant qui réunit ventes, caisses, stocks et dépenses, avec des menus par QR code pour commander depuis son téléphone.",
		},
		problem: {
			en: "Running a restaurant means taking orders, collecting payments, tracking stock and expenses, and following performance. Done by hand or with scattered tools, errors pile up and the staff’s work gets harder. ScaniFood started as a way to simplify order taking and cut those errors, then grew to cover the restaurant’s wider management and digital needs.",
			fr: "La gestion d’un restaurant implique la prise de commandes, les encaissements, le suivi des stocks et des dépenses, et celui des performances. Faites à la main ou avec des outils dispersés, ces opérations accumulent les erreurs et compliquent le travail du personnel. ScaniFood est d’abord né pour simplifier la prise de commandes et limiter ces erreurs, puis a évolué vers des besoins plus larges de gestion et de digitalisation des restaurants.",
		},
		features: [
			{
				title: { en: "Sales and cash registers", fr: "Ventes et caisses" },
				text: {
					en: "Orders taken and managed, sales and payments tracked, cash register operations handled.",
					fr: "Prise et gestion des commandes, suivi des ventes et des encaissements, gestion des opérations de caisse.",
				},
			},
			{
				title: { en: "Stock and inventory", fr: "Stocks et inventaire" },
				text: {
					en: "Products and stock managed, inventories tracked, stock movements checked.",
					fr: "Gestion des produits et des stocks, suivi des inventaires, contrôle des mouvements de stock.",
				},
			},
			{
				title: { en: "QR code menus and ordering", fr: "Menus numériques et commandes par QR code" },
				text: {
					en: "Restaurants build and customize their menu. Customers scan a QR code to browse it and order from their phone, at the table or to take away, and the order goes straight to the restaurant’s dashboard.",
					fr: "Le restaurant crée et personnalise sa carte. Les clients scannent un QR code pour la consulter et commander depuis leur téléphone, sur place ou à emporter, et la commande arrive directement dans l’interface de gestion.",
				},
			},
			{
				title: { en: "Expenses and reporting", fr: "Dépenses et pilotage" },
				text: {
					en: "Expenses tracked, activity reports and statistics, restaurant performance followed.",
					fr: "Suivi des dépenses, rapports et statistiques d’activité, suivi des performances du restaurant.",
				},
			},
			{
				title: { en: "Several branches", fr: "Plusieurs établissements" },
				text: {
					en: "Several branches managed from one account.",
					fr: "Plusieurs succursales gérées depuis un même compte.",
				},
			},
			{
				title: { en: "Customer space", fr: "Espace client" },
				text: {
					en: "Customers sign up and get access to promotional offers.",
					fr: "Les clients s’inscrivent et accèdent aux offres promotionnelles.",
				},
			},
		],
		screenshots: [],
		solo: false,
		contribution: {
			en: "As co-founder, I took part in building the product from design to development: product thinking and feature design, the user interfaces in React and Next.js, their integration with the Symfony backend, and the management and ordering flows. One challenge was orders from the same table: several guests can order separately, and some share an order while others pay for their own. Tying orders to the table was not enough, so the waiter asks guests whether they want to be grouped and, if so, merges their orders.",
			fr: "En tant que cofondateur, j’ai participé à la construction du produit, de sa conception à son développement : réflexion produit et conception des fonctionnalités, interfaces utilisateur en React et Next.js, leur intégration avec le backend Symfony, et les parcours de gestion et de commande. Un des défis concernait les commandes d’une même table : plusieurs personnes peuvent commander séparément, et certaines partagent une commande quand d’autres gèrent leurs consommations individuellement. Associer les commandes à la table ne suffisait pas : le serveur demande aux clients s’ils souhaitent être regroupés et, si oui, fusionne leurs commandes.",
		},
		decisions: [
			{
				en: "Orders from the same table stay separate by default, and the waiter merges them when the guests want to be grouped: individual and shared orders are both covered.",
				fr: "Les commandes d’une même table restent séparées par défaut, et le serveur les fusionne quand les clients veulent être regroupés : commandes individuelles et partagées sont couvertes.",
			},
			{
				en: "The point of sale is built on an offline-capable architecture.",
				fr: "La caisse repose sur une architecture capable de fonctionner hors ligne.",
			},
			{
				en: "One responsive web app for computer, tablet and smartphone.",
				fr: "Une seule application web adaptée à l’ordinateur, la tablette et le smartphone.",
			},
		],
		diagram: null,
		metrics: [{ value: "1", label: { en: "restaurant already using it", fr: "établissement déjà utilisateur" } }],
	},
	{
		// ⚠️ Publish only with the client's written approval. Keep partner names and financial data out,
		// screenshots included.
		slug: "endam",
		name: "ENDAM",
		logo: { src: "/images/logos/endam.webp", width: 80, height: 49, tile: true },
		clientWork: true,
		stack: [
			"React",
			"Vite",
			"Node.js",
			"Express",
			"PostgreSQL",
			"Prisma",
			"Redis",
			"React Native",
			"Google Maps",
			"Copernicus Data Space",
			"OpenAI",
		],
		rowStack: ["AgriTech", "Satellite Monitoring", "AI", "Fullstack", "Web", "Mobile"],
		status: { en: "Live", fr: "En production" },
		url: "https://www.endam-agri.com",
		role: { en: "Lead Developer · Fullstack", fr: "Lead Developer · Fullstack" },
		pitch: {
			en: "Agricultural management platform that combines satellite monitoring of farms, supervision and support of producers, and the management of agricultural financing.",
			fr: "Plateforme de gestion agricole qui associe le suivi satellitaire des exploitations, la supervision et l’accompagnement des producteurs, et la gestion des financements agricoles.",
		},
		problem: {
			en: "Following farms means identifying plots, watching crops grow, supporting producers, supervising field activity and tracking financing. All of it needs producers, farming organizations, aggregators and supervision teams to work together. ENDAM brings these processes into one place, gives each actor tools suited to their role, and uses satellite data to follow the farms.",
			fr: "Le suivi des exploitations agricoles implique l’identification des parcelles, l’observation des cultures, l’accompagnement des producteurs, la supervision des activités et le suivi des financements. Ces opérations demandent une bonne coordination entre producteurs, organisations agricoles, agrégateurs et équipes de supervision. ENDAM centralise ces processus, donne à chaque acteur des outils adaptés à sa mission, et exploite les données satellitaires pour suivre les exploitations.",
		},
		features: [
			{
				title: { en: "Satellite monitoring and mapping", fr: "Suivi satellitaire et cartographie" },
				text: {
					en: "Plots mapped and outlined, vegetation followed over time with the NDVI index and soil moisture, from Copernicus Data Space imagery.",
					fr: "Parcelles cartographiées et délimitées, évolution de la végétation suivie avec l’indice NDVI et l’humidité des sols, à partir des données Copernicus Data Space.",
				},
			},
			{
				title: { en: "Farming actors", fr: "Acteurs agricoles" },
				text: {
					en: "Spaces for producers, organizations and aggregators, with access and permissions by profile, and farm information in one place.",
					fr: "Espaces dédiés aux producteurs, organisations et agrégateurs, accès et permissions selon le profil, et informations des exploitations centralisées.",
				},
			},
			{
				title: { en: "Supervision and field support", fr: "Supervision et accompagnement" },
				text: {
					en: "Agents’ activities organized and followed, producers supported in the field, visits and supervision reports recorded.",
					fr: "Activités des agents organisées et suivies, producteurs accompagnés sur le terrain, visites et rapports de supervision enregistrés.",
				},
			},
			{
				title: { en: "Agricultural financing", fr: "Financements agricoles" },
				text: {
					en: "Financing information and operations tracked in the same platform.",
					fr: "Informations et opérations de financement suivies dans la même plateforme.",
				},
			},
			{
				title: { en: "AI recommendations, human-validated", fr: "Recommandations IA validées par un humain" },
				text: {
					en: "AI drafts recommendations, a supervisor reviews and validates them, then the agent passes them on to the producer.",
					fr: "L’IA génère des recommandations, un superviseur les revoit et les valide, puis l’agent les transmet au producteur.",
				},
			},
		],
		screenshots: [],
		solo: false,
		contribution: {
			en: "I was responsible for the technical side of the project and led the development of its web components: the React and Vite frontend, the Node.js and Express API, the PostgreSQL database, the Copernicus satellite integration, the management, supervision and financing features, and the AI recommendations. I worked with another developer who built the React Native mobile app. The main challenge was learning domains that were new to me, farming practices, financing mechanisms and vegetation indices like NDVI, and turning complex business processes into features that very different users could understand.",
			fr: "J’ai assuré la responsabilité technique du projet et piloté le développement de ses composantes web : le frontend React et Vite, l’API Node.js et Express, la base PostgreSQL, l’intégration des données satellitaires Copernicus, les fonctionnalités de gestion, de supervision et de financement, et les recommandations par IA. J’ai travaillé avec un autre développeur chargé de l’application mobile React Native. Le principal défi a été de comprendre des domaines que je découvrais, pratiques agricoles, mécanismes de financement et indices de végétation comme le NDVI, et de traduire des processus métier complexes en fonctionnalités compréhensibles par des profils très différents.",
		},
		decisions: [],
		diagram: null,
		metrics: [
			{ value: "534", label: { en: "producers", fr: "producteurs" } },
			{ value: "276", label: { en: "plots", fr: "parcelles" } },
			{ value: "4", label: { en: "organizations", fr: "organisations" } },
			{
				value: "5",
				label: {
					en: "user profiles: producers, organizations, aggregators, agents, supervisors",
					fr: "profils : producteurs, organisations, agrégateurs, agents, superviseurs",
				},
			},
		],
	},
	{
		slug: "afimey-store",
		name: "Afimey Store",
		logo: { src: "/images/logos/afimey-store.png", width: 74, height: 82, tile: true },
		clientWork: true,
		stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "TanStack Router", "TanStack Query"],
		rowStack: ["E-commerce", "Frontend", "Back office", "Web"],
		status: { en: "Live", fr: "En production" },
		url: "https://afimeystore.com",
		role: { en: "Frontend developer", fr: "Développeur frontend" },
		pitch: {
			en: "E-commerce platform where customers order products online, from food and clothing to electronics and home decoration.",
			fr: "Plateforme e-commerce pour commander des produits en ligne, de l’alimentation et des vêtements à l’électronique et à la décoration.",
		},
		problem: {
			en: "Afimey Store sells very different kinds of products in one place. Customers need to find their way through the catalog quickly and order online, and the team needs back offices to run the store.",
			fr: "Afimey Store réunit des produits très différents dans une même boutique. Les clients doivent s’y retrouver rapidement et commander en ligne, et l’équipe a besoin de back-offices pour gérer la boutique.",
		},
		features: [
			{
				title: { en: "Catalog by category", fr: "Catalogue par catégorie" },
				text: {
					en: "Nine categories in the main menu, and popular products that can be filtered by category.",
					fr: "Neuf catégories dans le menu principal, et des produits populaires à filtrer par catégorie.",
				},
			},
			{
				title: { en: "Product search", fr: "Recherche de produits" },
				text: {
					en: "A search bar in the header.",
					fr: "Une barre de recherche dans l’en-tête.",
				},
			},
			{
				title: { en: "Cart, favorites and account", fr: "Panier, favoris et compte" },
				text: {
					en: "Customers save products, fill their cart and order from their account.",
					fr: "Les clients gardent des produits en favoris, remplissent leur panier et commandent depuis leur compte.",
				},
			},
			{
				title: { en: "Back offices", fr: "Back-offices" },
				text: {
					en: "Separate interfaces to manage the store.",
					fr: "Des interfaces dédiées à la gestion de la boutique.",
				},
			},
		],
		screenshots: [
			{
				src: "/images/projects/afimey-store.webp",
				width: 1904,
				height: 1080,
				alt: {
					en: "Afimey Store homepage: search bar, category menu, banner and popular products",
					fr: "Page d’accueil d’Afimey Store : barre de recherche, menu des catégories, bannière et produits populaires",
				},
				caption: { en: "Store homepage", fr: "Page d’accueil de la boutique" },
			},
		],
		solo: false,
		contribution: {
			en: "There were two of us: I was the frontend developer, working with a backend developer. I built all the user interfaces, including the back offices.",
			fr: "Nous étions deux : j’étais le développeur frontend, aux côtés d’un développeur backend. J’ai développé toutes les interfaces utilisateur, y compris celles des back-offices.",
		},
		decisions: [],
		diagram: null,
		metrics: [],
	},
	{
		slug: "lvg-smart",
		name: "LVG Smart",
		logo: { src: "/images/logos/lvg-smart.png", width: 88, height: 56, tile: true },
		clientWork: true,
		stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Vercel"],
		rowStack: ["Showcase website", "Sanitation", "CMS", "Web"],
		status: { en: "Live", fr: "En production" },
		url: "https://www.lvgsmart.com",
		role: { en: "Design + web development", fr: "Design + développement web" },
		pitch: {
			en: "Showcase website for LVG Smart, a company in Guinea specializing in sanitation work.",
			fr: "Site vitrine de LVG Smart, entreprise basée en Guinée et spécialisée dans les travaux d’assainissement.",
		},
		problem: {
			en: "LVG, Les Vidangeurs de Guinée, does sanitation work around the clock, emergencies included. The site presents the company and its services, and makes it quick to get in touch.",
			fr: "LVG, Les Vidangeurs de Guinée, réalise des travaux d’assainissement 24 h/24, urgences comprises. Le site présente l’entreprise et ses services, et permet de la contacter rapidement.",
		},
		features: [
			{
				title: { en: "Company, services and activities", fr: "Entreprise, services et activités" },
				text: {
					en: "A section for each, reachable from the main menu.",
					fr: "Une rubrique pour chacun, accessible depuis le menu principal.",
				},
			},
			{
				title: { en: "Quick contact", fr: "Contact rapide" },
				text: {
					en: "Phone number in the header and a contact button at the top of the homepage.",
					fr: "Numéro de téléphone dans l’en-tête et bouton de contact en haut de la page d’accueil.",
				},
			},
			{
				title: { en: "Content in Sanity", fr: "Contenus dans Sanity" },
				text: {
					en: "The site’s content is managed in a headless CMS.",
					fr: "Les contenus du site sont gérés dans un CMS headless.",
				},
			},
		],
		screenshots: [
			{
				src: "/images/projects/lvg-smart.webp",
				width: 1910,
				height: 1080,
				alt: {
					en: "LVG Smart homepage: menu, phone number, and a sanitation truck behind the title Les Vidangeurs de Guinée",
					fr: "Page d’accueil de LVG Smart : menu, numéro de téléphone et camion d’assainissement derrière le titre Les Vidangeurs de Guinée",
				},
				caption: { en: "Homepage", fr: "Page d’accueil" },
			},
		],
		solo: true,
		contribution: {
			en: "I built the whole site on my own, from design to development.",
			fr: "J’ai réalisé tout le site seul, du design au développement.",
		},
		decisions: [],
		diagram: null,
		metrics: [],
	},
];
