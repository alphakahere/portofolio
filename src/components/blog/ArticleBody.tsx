import Image from "next/image";
import Link from "next/link";
import { PortableText, toPlainText, type PortableTextComponents } from "@portabletext/react";
import CodeBlock from "./CodeBlock";
import { parseImageRef, type Article } from "@/lib/blog";

const OLD_BLOG = "https://blog.alphakahere.dev/";
const media = "my-6 block rounded-md border border-border";

const components = (locale: string): PortableTextComponents => ({
	block: {
		normal: ({ children, value }) => 
			// Blank lines typed in the CMS
			toPlainText(value).trim() ? <p className="my-5">{children}</p> : null,
		h2: ({ children }) => (
			<h2 className="mb-4 mt-12 text-2xl font-semibold text-foreground">{children}</h2>
		),
		h3: ({ children }) => (
			<h3 className="mb-3 mt-10 text-xl font-semibold text-foreground">{children}</h3>
		),
		h4: ({ children }) => <h4 className="mb-3 mt-8 font-semibold text-foreground">{children}</h4>,
		h5: ({ children }) => <h5 className="mb-3 mt-8 font-semibold text-foreground">{children}</h5>,
		blockquote: ({ children }) => (
			<blockquote className="my-6 rounded-md bg-surface p-5 text-foreground">{children}</blockquote>
		),
	},
	list: {
		bullet: ({ children }) => (
			<ul className="my-5 list-disc space-y-2 pl-5 marker:text-foreground-muted">{children}</ul>
		),
		number: ({ children }) => (
			<ol className="my-5 list-decimal space-y-2 pl-5 marker:text-foreground-muted">{children}</ol>
		),
	},
	marks: {
		strong: ({ children }) => (
			<strong className="font-semibold text-foreground">{children}</strong>
		),
		code: ({ children }) => (
			<code className="break-words rounded-[4px] bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-foreground">
				{children}
			</code>
		),
		highlight: ({ children }) => (
			<mark className="rounded-[4px] bg-accent-subtle px-1 text-foreground">{children}</mark>
		),
		link: ({ children, value, text }) => {
			const href = typeof value?.href === "string" ? value.href.trim() : "";
			// The CMS stores screenshots and screen recordings as plain links
			if (/^https:\/\/i\.imgur\.com\/.+\.(png|jpe?g|gif|webp)$/i.test(href)) {
				// eslint-disable-next-line @next/next/no-img-element -- size unknown, some are GIFs
				return <img src={href} alt={text} loading="lazy" className={`${media} h-auto max-w-full`} />;
			}
			if (href.startsWith("https://www.loom.com/embed/")) {
				return (
					<iframe
						src={href}
						title={text}
						loading="lazy"
						allowFullScreen
						className={`${media} aspect-video w-full`}
					/>
				);
			}
			const className =
				"break-words text-accent underline underline-offset-4 transition-colors hover:text-accent-hover";
			if (href.startsWith(OLD_BLOG)) {
				return (
					<Link href={`/${locale}/blog/${href.slice(OLD_BLOG.length)}`} className={className}>
						{children}
					</Link>
				);
			}
			if (!/^https?:\/\//.test(href)) return <>{children}</>;
			return (
				<a href={href} target="_blank" rel="noopener noreferrer" className={className}>
					{children}
				</a>
			);
		},
	},
	types: {
		codeBlock: ({ value }) => (
			<CodeBlock code={value.code ?? ""} language={value.language} filename={value.filename} />
		),
		image: ({ value }) => {
			const image = parseImageRef(value.asset?._ref ?? "");
			return image ? (
				<Image {...image} alt="" sizes="(min-width: 768px) 720px, 100vw" className={`${media} h-auto`} />
			) : null;
		},
	},
});

export default function ArticleBody({ body, locale }: { body: Article["body"]; locale: string }) {
	return <PortableText value={body} components={components(locale)} />;
}
