import { unstable_setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import QuickProof from "@/components/sections/QuickProof";
import SelectedWork from "@/components/sections/SelectedWork";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stack";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

// Section order: docs/DESIGN_SYSTEM.md §7
export default function Home({ params: { locale } }: { params: { locale: string } }) {
	unstable_setRequestLocale(locale);
	return (
		<>
			<Hero />
			<QuickProof />
			<SelectedWork />
			<Services />
			<Experience />
			<Stack />
			<About />
			<Contact />
		</>
	);
}
