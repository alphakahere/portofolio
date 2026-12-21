/** Non-translated homepage data. Labels live in messages under the same keys. */

/** TODO: replace [X] with real numbers. */
export const stats = [
	{ key: "years", value: "[X]+" },
	{ key: "products", value: "[X]" },
	{ key: "markets", value: "2" },
] as const;

export const services = ["web", "mobile", "backend", "architecture"] as const;

/**
 * TODO: set `start` and `end` (`null` shows [YEAR]) and replace the bracketed texts in messages.
 * Concree and Volkeno are sample entries: only the Volkeno role is confirmed.
 */
export const experience = [
	{ key: "endam", company: "ENDAM", start: null, end: "present", stack: ["Express", "React", "Mapbox"] },
	{ key: "scanifood", company: "Scanifood", start: null, end: "present", stack: ["Symfony", "Next.js"] },
	{ key: "concree", company: "Concree", start: null, end: null, stack: ["[Stack]"] },
	{ key: "volkeno", company: "Volkeno", start: null, end: null, stack: ["[Stack]"] },
] as const satisfies readonly {
	key: string;
	company: string;
	start: string | null;
	end: string | null;
	stack: readonly string[];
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
