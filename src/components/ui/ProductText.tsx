import type { ReactNode } from "react";
import HoverCard from "./HoverCard";

export type ProductMention = { name: string; url: string | null; description: string };

/** Text where each product name becomes a HoverCard (description, and site or internal label). */
export default function ProductText({
	text,
	products,
	internalLabel,
}: {
	text: string;
	products: readonly ProductMention[];
	internalLabel: string;
}) {
	if (products.length === 0) return <>{text}</>;
	const names = products.map((p) => p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	const parts = text.split(new RegExp(`(${names.join("|")})`));
	const seen = new Set<string>();
	return (
		<>
			{parts.map((part, i): ReactNode => {
				const product = products.find((p) => p.name === part);
				// Only the first mention gets the card; later ones stay plain text.
				if (!product || seen.has(part)) return part;
				seen.add(part);
				return (
					<HoverCard
						key={i}
						name={product.name}
						href={product.url}
						description={product.description}
						internalLabel={internalLabel}
					/>
				);
			})}
		</>
	);
}
