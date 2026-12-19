import { unstable_setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import Services from "@/components/sections/Services";
import LatestArticles from "@/components/sections/LatestArticles";
import Contact from "@/components/sections/Contact";

// Section order: docs/DESIGN_SYSTEM.md §7
export default function Home({ params: { locale } }: { params: { locale: string } }) {
	unstable_setRequestLocale(locale);
	return (
		<>
			<Hero />
			<Services />
			<SelectedWork />
			<LatestArticles />
			<Contact />
		</>
	);
}
