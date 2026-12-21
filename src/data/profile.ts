/** Non-translated homepage data. Labels live in messages under the same keys. */

import { projects, type Project } from "./projects";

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
 * TODO: scope lines and missions still in brackets.
 */
export const experience = [
	{
		key: "concree",
		company: "Concree",
		start: "2024-09",
		end: "present",
		stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "NestJS", "Prisma", "Pusher", "AI integration"],
		projects: [],
	},
	{
		key: "innovatelq",
		company: "Innovatelq",
		start: "2024-05",
		end: "2024-09",
		stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "REST APIs", "Prisma"],
		projects: [],
	},
	{
		key: "epastelsoft",
		company: "Epastelsoft",
		start: "2024-01",
		end: "2024-05",
		stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
		projects: [],
	},
	{
		key: "volkeno",
		company: "Volkeno",
		start: "2021-11",
		end: "2024-02",
		stack: ["React", "Next.js", "TypeScript", "Laravel", "Bootstrap", "Tailwind CSS"],
		projects: [],
	},
] as const satisfies readonly {
	key: string;
	company: string;
	start: string | null;
	end: string | null;
	stack: readonly string[];
	/** Case studies built in this job, linked from its page. Hidden while empty. */
	projects: readonly Project["slug"][];
}[];

/** In display order. Each item needs an icon in `tech-icons.ts`. */
export const stackGroups = [
	{ key: "frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
	{ key: "mobile", items: ["React Native"] },
	{ key: "backend", items: ["NestJS", "Express", "Symfony", "Firebase", "Supabase"] },
	{ key: "data", items: ["PostgreSQL · PostGIS", "Prisma", "Redis"] },
	{ key: "tools", items: ["Git", "Docker", "Vercel", "Claude", "Codex"] },
] as const;

/** About page. TODO: replace the bracketed texts in messages (`about.*`). */
export const facts = ["location", "timezone", "languages", "mode"] as const;
export const principles = ["network", "mobile", "data", "feedback"] as const;
export const nowItems = ["focus", "availability", "lookingFor"] as const;
