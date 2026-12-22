import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/layout/ThemeProvider";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/react";
import { locales, site } from "@/data/site";

type Props = {
	children: React.ReactNode;
	params: { locale: string };
};

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "meta" });
	const url = `${site.url}/${locale}`;
	return {
		metadataBase: new URL(site.url),
		title: t("title"),
		description: t("description"),
		authors: [{ name: site.author }],
		creator: site.author,
		alternates: {
			canonical: url,
			languages: {
				en: `${site.url}/en`,
				fr: `${site.url}/fr`,
				"x-default": site.url,
			},
		},
		openGraph: {
			type: "website",
			locale: locale === "fr" ? "fr_FR" : "en_US",
			url,
			title: t("title"),
			description: t("description"),
			siteName: site.name,
			images: [{ url: "/images/og.png", width: 1200, height: 630, alt: site.author }],
		},
		twitter: {
			card: "summary_large_image",
			title: t("title"),
			description: t("description"),
			images: ["/images/og.png"],
			creator: "@alphakahere",
		},
		icons: { icon: "/favicon.png", apple: "/favicon.png" },
		robots: { index: true, follow: true },
	};
}

export default async function RootLayout({ children, params: { locale } }: Props) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations("nav");
	return (
		<html
			lang={locale}
			className={`${GeistSans.variable} ${GeistMono.variable}`}
			suppressHydrationWarning
		>
			<body>
				<ThemeProvider>
					<a
						href="#main"
						className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-on-accent"
					>
						{t("skipToContent")}
					</a>
					<Navbar />
					<main id="main">{children}</main>
					<Footer />
				</ThemeProvider>
				<Analytics />
			</body>
		</html>
	);
}
