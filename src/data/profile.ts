/** Non-translated homepage data. Labels live in messages under the same keys. */

import { projects, type Project } from "./projects";
import type { Localized } from "./site";

/** Hero figures. Project counts come from `projects.ts`, so adding a project updates them. */
export const stats = [
	{ key: "years", value: "+5" },
	{ key: "projects", value: String(projects.length) },
	{ key: "client", value: String(projects.filter((project) => project.clientWork).length) },
] as const;

export const services = ["web", "mobile", "ai", "audit"] as const;

/**
 * Most recent first. Dates are "YYYY-MM" (or "YYYY"), `null` shows [YEAR].
 * Each job has a page at /experience/[key]; its text and missions are in messages (`experience.items`).
 */
export const experience = [
	{
		key: "concree",
		company: "Concree",
		logo: { src: "/images/logos/concree.svg" },
		url: "https://concree.com",
		location: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
		start: "2024-09",
		end: "present",
		stack: [
			"React",
			"TypeScript",
			"Tailwind CSS",
			"shadcn/ui",
			"TanStack Query",
			"Node.js",
			"Express",
			"NestJS",
			"Prisma",
			"PostgreSQL",
			"Redis",
			"Socket.IO",
			"Pusher",
			"AI integration",
		],
		projects: [],
		products: [
			{
				name: { en: "Wekomkom", fr: "Wekomkom" },
				url: "https://wekomkom.com",
				description: {
					en: "Concree’s platform for entrepreneurs: funding opportunities, mentors and events matched to each profile, with AI recommendations.",
					fr: "La plateforme de Concree pour les entrepreneurs : opportunités de financement, mentors et événements proposés selon chaque profil, avec des recommandations par IA.",
				},
			},
			{
				// Not public: no link, no screenshots, no client names or internal figures.
				name: { en: "Kangam", fr: "Kangam" },
				url: null,
				description: {
					en: "Concree’s internal collaborative workspace: OKRs and weekly check-ins, tasks, agenda, messaging, documents, requests and an AI assistant. Invitation-only, with six roles.",
					fr: "L’espace de travail collaboratif interne de Concree : OKR et points hebdomadaires, tâches, agenda, messagerie, documents, demandes et un assistant IA. Sur invitation, avec six rôles.",
				},
			},
		],
		steps: [],
	},
	{
		key: "innovatelq",
		company: "Innovatelq",
		logo: { src: "/images/logos/innovatelq.png", tile: true },
		url: null,
		location: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
		start: "2024-05",
		end: "2024-09",
		stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "REST APIs", "Prisma"],
		projects: [],
		products: [],
		steps: [],
	},
	{
		key: "epastelsoft",
		company: "Epastelsoft",
		logo: { src: "/images/logos/epastelsoft.svg", tile: true },
		url: "https://www.epastelsoft.com",
		location: { en: "Dakar, Senegal · Remote", fr: "Dakar, Sénégal · À distance" },
		start: "2024-01",
		end: "2024-05",
		stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
		projects: [],
		products: [],
		steps: [],
	},
	{
		key: "volkeno",
		company: "Volkeno",
		logo: { src: "/images/logos/volkeno.svg" },
		url: "https://volkeno.com",
		location: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
		start: "2021-11",
		end: "2024-02",
		stack: ["React", "Next.js", "TypeScript", "Laravel", "Bootstrap", "Tailwind CSS"],
		projects: [],
		products: [],
		steps: [
			{ title: { en: "Intern", fr: "Stagiaire" }, start: "2021-11", end: "2022-01" },
			{ title: { en: "Junior Web Developer", fr: "Développeur web junior" }, start: "2022-02", end: "2023-01" },
			{ title: { en: "Mid-level Web Developer", fr: "Développeur web confirmé" }, start: "2023-02", end: "2024-02" },
		],
	},
] as const satisfies readonly {
	key: string;
	company: string;
	/** Shown in the company circle; `null` shows the initial. `tile`: on white, for logos that need it. */
	logo: { src: string; tile?: boolean } | null;
	/** Company site, linked from the job page. */
	url: string | null;
	/** City, or remote. `null` shows [Location]. */
	location: Localized | null;
	start: string | null;
	end: string | null;
	stack: readonly string[];
	/** Case studies built in this job, linked from its page. Hidden while empty. */
	projects: readonly Project["slug"][];
	/** Products named in the job's summary (same words as in messages): a card with the description and a link, or an internal-tool label when `url` is null. */
	products: readonly { name: Localized; url: string | null; description: Localized }[];
	/** Promotions within the job, oldest first. Shown when there are several. */
	steps: readonly { title: Localized; start: string; end: string }[];
}[];

/** In display order. Each item needs an icon in `tech-icons.ts`. */
export const stackGroups = [
	{
		key: "frontend",
		items: [
			"React",
			"Next.js",
			"TypeScript",
			"JavaScript",
			"HTML5",
			"CSS3",
			"Tailwind CSS",
			"Bootstrap",
			"shadcn/ui",
			"Radix UI",
			"Framer Motion",
			"Redux",
			"TanStack Query",
			"Zod",
		],
	},
	{ key: "mobile", items: ["React Native"] },
	{
		key: "backend",
		items: ["Node.js", "Express", "NestJS", "Laravel", "Firebase", "Supabase", "Pusher", "Sanity"],
	},
	{ key: "data", items: ["PostgreSQL · PostGIS", "MySQL", "Prisma", "Redis"] },
	{
		key: "tools",
		items: [
			"Git",
			"GitHub Actions",
			"Docker",
			"Vercel",
			"Vite",
			"Webpack",
			"Jest",
			"Testing Library",
			"Postman",
			"Figma",
			"Claude",
			"Codex",
		],
	},
] as const;

/** About page. TODO: replace the bracketed texts in messages (`about.*`). */
export const facts = ["location", "timezone", "languages", "mode"] as const;
export const principles = ["network", "mobile", "data", "feedback"] as const;
export const nowItems = ["focus", "availability", "lookingFor"] as const;
