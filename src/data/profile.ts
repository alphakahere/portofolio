/** Non-translated homepage data. Labels live in messages under the same keys. */

export const heroStack = ["Next.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "React Native"];

/** TODO: replace [X] with real numbers. */
export const stats = [
	{ key: "years", value: "[X]+" },
	{ key: "products", value: "[X]" },
	{ key: "markets", value: "2" },
] as const;

export const services = ["web", "mobile", "backend", "architecture"] as const;

/** TODO: set `start` (`null` shows [YEAR]) and replace the bracketed scope lines in messages. */
export const experience = [
	{ key: "endam", start: null, stack: ["Express", "React", "Mapbox"] },
	{ key: "scanifood", start: null, stack: ["Symfony", "Next.js"] },
] as const;

export const stackGroups = [
	{ key: "frontend", items: ["Next.js", "React", "Tailwind CSS"] },
	{ key: "backend", items: ["NestJS", "Express", "Symfony"] },
	{ key: "mobile", items: ["React Native"] },
	{ key: "data", items: ["PostgreSQL · PostGIS", "Prisma", "Redis"] },
] as const;

export const ventures = ["scanifood", "visitguinea"] as const;
