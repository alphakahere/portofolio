---
title: "Comment créer un blog avec NextJs et Sanity Partie 2"
excerpt: "Dans cette partie, nous allons voir la Personnalisation du type blockContent, l'affichage avec PortableText, et la mise en Évidence du Code Input"
publishedAt: 2023-11-08
tags: [web, blog, nextjs, sanity]
cover: /images/blog/comment-creer-un-blog-avec-nextjs-et-sanity-partie-2/cover.png
source: "https://github.com/alphakahere/blog.alphakahere.dev"
---

Hello guys, Bienvenue dans la seconde partie du tutoriel Comment créer un blog avec NextJs et Sanity. Dans cette partie, nous allons aborder les points suivants :

1. La personnalisation du type BlockContent
2. Comment afficher notre contenu en utilisant PortableText de React
3. Comment mettre en évidence le code input

### Étape 1 : La personnalisation du type BlockContent

Ce type nous permet de gérer du contenu structuré tel que du texte enrichi et des composants réutilisables. Dans la [première partie,](/blog/comment-creer-un-blog-avec-nextjs-et-sanity) nous l’avons utilisé pour le contenu de nos articles. Le fichier blockContent.ts est l'endroit où nous personnalisons notre éditeur de texte dans Sanity Studio.

Dans ce fichier, vous découvrirez rapidement tous les types énumérés, organisés en sections :

- styles pour les styles de texte (H1, Citation, etc.)
- les listes pour les listes (listes non ordonnées et listes numérotées)
- les marques pour les autres objets (décorateurs comme strong, emphasis, underline, etc., annotations comme link).

Pour la personnalisation des styles, nous devons juste mettre à jour le bloc style comme ceci :

```typescript
styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'H1', value: 'h1'},
        {title: 'H2', value: 'h2'},
        {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'},
        {title: 'H5', value: 'h5'},
        {title: 'H6', value: 'h5'},
        {title: 'Quote', value: 'blockquote'},
     ],
```

Le **title** représente le nom de notre élément dans l’éditeur de texte et **value,** c'est la balise qui va contenir le texte que nous y mettrons

Passons au type list, Actuellement, nous n'avons que le type **bullet** (liste non ordonnée)

On va modifier le type comme ceci pour ajouter les liste ordonnés

```typescript
lists: [
          { title: "Bullet", value: "bullet" },
          { title: "Numeroted", value: "number" },
       ],
```

Pour les décorateurs :

```typescript
decorators: [
                { title: "Strong", value: "strong" },
                { title: "Emphasis", value: "em" },
                { title: "Code", value: "code" },
                { title: "Underline", value: "underline" },
                { title: "Strike", value: "strike-through" },
                {
                    title: "Highlight",
                    value: "highlight",
                    icon: () => "H",
                },
            ],
```

Cependant, en ce qui concerne les annotations et les images, aucune modification n'est nécessaire dans notre cas. Les annotations sont destinées à l'ajout de liens, et les images servent à l'insertion d'images.

Voici notre éditeur de texte actuel :

![](/images/blog/comment-creer-un-blog-avec-nextjs-et-sanity-partie-2/1.png)

Nous venons d'intégrer de nouveaux éléments à notre éditeur de texte. Maintenant, examinons comment ajouter le bloc de code. Vous avez peut-être remarqué la présence d'un élément de code dans notre éditeur, mais celui-ci n'est pas adapté aux blocs de code plus volumineux et ne dispose pas de certaines fonctionnalités supplémentaires telles que l'affichage de la langue et la mise en surbrillance. Sanity propose un plugin **`@sanity/code-input`** spécialement conçu pour être utilisé avec leurs propres documents, et nous offre la possibilité de l'intégrer également.

Pour l’avoir, nous devons l’installer \*\*\*\*dans notre studio en exécutant la commande ci-dessous :

```
cd studio 
yarn add @sanity/code-input
```

Ajouter le plugin dans le fichier `sanity.config.ts`

```typescript
import {codeInput} from '@sanity/code-input'

export default defineConfig({
  //...
  plugins: [deskTool(), visionTool(), codeInput()],
 //...
})
```

Ensuite rajoutons le champ **code** dans le schéma blockContent

```typescript
//...
of: [
//...
defineField({
      type: 'code',
      name: 'codeBlock',
      title: 'Code',
    }),
]
//...
```

Voici la nouvelle version de notre editeur avec le bloc code, situé juste à côté de l'option d'insertion d'image.

![](/images/blog/comment-creer-un-blog-avec-nextjs-et-sanity-partie-2/2.png)

Si vous récupérez le conteny de votre article, vous obtiendrez un tableau d'objets où tous les éléments sont dans des blocs rendant la lecture difficile. Pour afficher le texte portable de manière lisible, nous allons utiliser le module [portabletext/react.](https://www.npmjs.com/package/@portabletext/react#portabletextreact)

Installez le module en exécutant la commande ci-dessous

```
yarn add @portabletext/react
```

Ensuite, importez-le dans la page détail des postes et lui passer le contenu de l’article.

```tsx
import { PortableText } from "@portabletext/react";


<PortableText
  value={body}
  components={serializers}
/>
```

**value :** prend le tableau d’objet que vous avez récupéré

**components:** est un sérialiseur qui vous permet de styliser vos blocs comme les h1, h2, a ….

```tsx
import { PortableTextComponents } from "@portabletext/react";
import React from "react";

const PortableSerializers: Partial<PortableTextComponents> = {
	block: {
		h1: ({ children }) => (
			<h1 className="text-2xl font-semibold mb-3 leading-10">
				# {children}
			</h1>
		),
		h2: ({ children }) => (
			<h2 className="text-xl font-semibold mb-3 mt-3 leading-10">
				{" "}
				{children}
			</h2>
		),
		h3: ({ children }) => (
			<h3 className="text-lg font-semibold mb-3 mt-3 leading-10">
				# {children}
			</h3>
		),
		normal: ({ children }) => (
			<p className="text-justify mb-3">{children}</p>
		),
		blockquote: ({ children }) => (
			<blockquote className="border-l-[4px] border-l-blue-500  block p-2 mb-3">
				{children}
			</blockquote>
		),
	},

	marks: {
		code: ({ children }: { children: any }) => (
			<pre className="bg-zinc-700 p-3 rounded">
				<code>{children}</code>
			</pre>
		),
		em: ({ children }) => <em className="italic">{children}</em>,
		strong: ({ children }) => (
			<strong className="font-bold">{children}</strong>
		),
		highlight: ({ children }) => (
			<span className="border border-blue-200 bg-blue-100 rounded text-dark p-4 mb-5 block">
				<span>💡</span>
				{children}
			</span>
		),
		link: ({ value, children }) => {
			const target = (value?.href || "").startsWith("http")
				? "_blank"
				: undefined;
			return (
				<a
					href={value?.href}
					target={target}
					rel={
						target === "_blank"
							? "noindex nofollow noopener noreferrer"
							: ""
					}
					className="text-blue-500 underline underline-offset-4"
				>
					{children}
				</a>
			);
		},
	},

	list: {
		bullet: ({ children }) => (
			<ul className="list-disc mb-4 pl-5">{children}</ul>
		),
		number: ({ children }) => (
			<ol className="list-decimal mb-4 pl-5">{children}</ol>
		),
	},

	listItem: {
		bullet: ({ children }) => <li className="mb-2">{children}</li>,

		checkmarks: ({ children }) => <li>✅ {children}</li>,
	},
};

export default PortableSerializers;
```

Maintenant que notre contenu est mis en forme, explorons la manière de mettre en évidence le code input.

### Étape 3 : Comment mettre en évidence le code input

Pour mettre en évidence le code, nous allons utiliser le module [prism-react-renderer](https://www.npmjs.com/package/prism-react-renderer)

Installation :

```
yarn add prism-react-renderer
```

Puis mettre à jour le sérialiseur comme ceci, en ajoutant le formatage du code block

```tsx
import { Highlight, themes } from "prism-react-renderer";

//Déclarer le type de la valeur du code block, pour pouvoir faire la destructuration
type CodeBlock = {
	value: { code: string; filename: string; language: string };
};

const PortableSerializers: Partial<PortableTextComponents> = {
	types: {
		codeBlock: ({ value }: CodeBlock) => {
			const { language, code } = value;
			return (
				<div className="bg-zinc-800 pt-3 mb-8">
					<div className="flex justify-end items-center px-3 gap-3 py-1 text-white">
						{language && (
							<p>
								langage:{" "}
								<span className="text-blue-500">
									{language}
								</span>
							</p>
						)}
					</div>
					<Highlight
						theme={themes.vsDark}
						code={code}
						language={language ?? "jsx"}
					>
						{({
							style,
							tokens,
							getLineProps,
							getTokenProps,
						}) => (
							<pre
								style={style}
								className="p-3 rounded overflow-x-auto"
							>
								{tokens.map((line, i) => (
									<div
										key={i}
										{...getLineProps({
											line,
										})}
									>
										{line.map(
											(
												token,
												key
											) => (
												<span
													key={
														key
													}
													{...getTokenProps(
														{
															token,
														}
													)}
												/>
											)
										)}
									</div>
								))}
							</pre>
						)}
					</Highlight>
				</div>
			);
		},
	},
...
}
```

À présent, vos blocs de code ressemblent à celui de ce blog.  Si c'est le cas **BRAVO !**\
\
C'est la fin de cette série, vous pouvez me laisser vos avis dans les commentaires.
