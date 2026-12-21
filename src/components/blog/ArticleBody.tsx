import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import Image from "next/image";
import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import CodeBlock from "./CodeBlock";
import type { ArticleHeading } from "@/lib/blog";
import remarkMark from "@/lib/remark-mark";

const media = "my-6 block rounded-md border border-border";
const linkStyle =
	"break-words text-accent underline underline-offset-4 transition-colors hover:text-accent-hover";

const components = (locale: string, headingIds: Map<number, string>): Components => ({
	p: ({ children }) => <p className="my-5">{children}</p>,
	// `id` from getHeadings, matched by source line; `scroll-mt` clears the sticky header
	h2: ({ node, children }) => (
		<h2
			id={headingIds.get(node?.position?.start.line ?? 0)}
			className="mb-4 mt-12 scroll-mt-24 text-2xl font-semibold text-foreground"
		>
			{children}
		</h2>
	),
	h3: ({ node, children }) => (
		<h3
			id={headingIds.get(node?.position?.start.line ?? 0)}
			className="mb-3 mt-10 scroll-mt-24 text-xl font-semibold text-foreground"
		>
			{children}
		</h3>
	),
	h4: ({ children }) => <h4 className="mb-3 mt-8 font-semibold text-foreground">{children}</h4>,
	h5: ({ children }) => <h5 className="mb-3 mt-8 font-semibold text-foreground">{children}</h5>,
	blockquote: ({ children }) => (
		<blockquote className="my-6 rounded-md bg-surface p-5 text-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0">
			{children}
		</blockquote>
	),
	ul: ({ children }) => (
		<ul className="my-5 list-disc space-y-2 pl-5 marker:text-foreground-muted">{children}</ul>
	),
	ol: ({ children, start }) => (
		<ol start={start} className="my-5 list-decimal space-y-2 pl-5 marker:text-foreground-muted">
			{children}
		</ol>
	),
	strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
	code: ({ children }) => (
		<code className="break-words rounded-[4px] bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-foreground">
			{children}
		</code>
	),
	mark: ({ children }) => (
		<mark className="rounded-[4px] bg-accent-subtle px-1 text-foreground">{children}</mark>
	),
	// ```jsx filename="App.jsx"
	pre: ({ node }) => {
		const code = node?.children[0];
		if (code?.type !== "element") return null;
		const text = code.children[0];
		const className = Array.isArray(code.properties.className) ? code.properties.className : [];
		return (
			<CodeBlock
				code={text?.type === "text" ? text.value : ""}
				language={className.map(String).find((name) => name.startsWith("language-"))?.slice(9)}
				filename={/filename="([^"]+)"/.exec(code.data?.meta ?? "")?.[1]}
			/>
		);
	},
	a: ({ children, href = "" }) => {
		// A Loom embed link becomes the video, titled with the link text
		if (href.startsWith("https://www.loom.com/embed/")) {
			return (
				<iframe
					src={href}
					title={String(children)}
					loading="lazy"
					allowFullScreen
					className={`${media} aspect-video w-full`}
				/>
			);
		}
		// Internal links are written without the locale: /blog/my-article
		if (href.startsWith("/")) {
			return (
				<Link href={`/${locale}${href}`} className={linkStyle}>
					{children}
				</Link>
			);
		}
		return (
			<a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
				{children}
			</a>
		);
	},
	img: ({ src = "", alt = "" }) => {
		if (!src.startsWith("/")) {
			// eslint-disable-next-line @next/next/no-img-element -- size unknown, some are GIFs
			return <img src={src} alt={alt} loading="lazy" className={`${media} h-auto max-w-full`} />;
		}
		const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
		return (
			<Image
				src={src}
				alt={alt}
				width={width}
				height={height}
				sizes="(min-width: 768px) 720px, 100vw"
				className={`${media} h-auto`}
			/>
		);
	},
});

type Props = { body: string; locale: string; headings: ArticleHeading[] };

export default function ArticleBody({ body, locale, headings }: Props) {
	const headingIds = new Map(headings.map(({ line, id }) => [line, id]));
	return (
		<Markdown remarkPlugins={[remarkMark]} components={components(locale, headingIds)}>
			{body}
		</Markdown>
	);
}
