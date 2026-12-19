const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ["geist"], // needed by next/font on Next 14
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "cdn.sanity.io",
				pathname: "/images/g3qciuuu/**",
			},
			{
				protocol: "https",
				hostname: "picsum.photos",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "i.imgur.com",
				pathname: "/**",
			},
		],
	},
	// i18n: {
	// 	locales: ["default", "en-US", "fr"],
	// 	defaultLocale: "default",
	// },
};

module.exports = withNextIntl(nextConfig);
