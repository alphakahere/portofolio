---
title: "Comment créer un blog avec NextJs et Sanity"
excerpt: "Dans ce tutoriel, je vais vous guider sur la création d’un blog à travers le processus de création de mon blog personnel en utilisant Next.js et Sanity"
publishedAt: 2023-10-26
tags: [web, blog, nextjs, sanity]
cover: /images/blog/comment-creer-un-blog-avec-nextjs-et-sanity/cover.png
source: "https://github.com/alphakahere/blog.alphakahere.dev"
---

La création d'un site web moderne peut sembler une tâche complexe, mais avec les bons outils et une méthodologie appropriée, cela peut être une expérience enrichissante. Dans ce tutoriel, je vais vous guider sur la création d’un blog à travers le processus de création de mon blog personnel en utilisant [Next.js,](https://nextjs.org/) un framework JavaScript côté serveur, et [Sanity](https://www.sanity.io/), un système de gestion de contenu (CMS) basé sur le cloud.

**Pourquoi Next.js et Sanity ?**

Avant de plonger dans les détails, il est important de comprendre pourquoi j’ai choisi ces technologies pour la création de mon blog.

**NextJS**: Next.js offre des fonctionnalités de rendu côté serveur (SSR), de routage dynamique et une excellente expérience de développement, excellent pour le SEO ce qui en fait un excellent choix pour les applications web modernes.

**Sanity**: Sanity est un [headless CMS](https://www.sanity.io/headless-cms) dédiée à la gestion de contenu. Il propose des outils pour exploiter les API, permettant ainsi de se connecter facilement à votre application web. Il possède une interface conviviale pour la création, la gestion de contenu et possède également une documentation complète.\
\
également une documentation complète.

Les principaux points que nous allons aborder dans ce tutoriel

- Etape 1: Installation de NextJS et de tailwindcss
- Etape 2: Configuration le dark mode avec next-themes
- Etape 3: Installation et configuration de Sanity Studio
- Etape 4: Création des schémas
- Etape 5: Récupération des données avec GROQ
- Etape 6: Afficher la liste des articles
- Etape 7: Afficher le contenu des articles
- Etape 8: Afficher les articles par tags

## Etape 1: Installation de NextJs

Pour créer un projet Nextjs,Ouvrez votre terminal et exécuter la commande suivante pour installer la dernière version

```text
npx create-next-app@latest
```

Lors de l'installation, vous verrez ces différents prompts, laissez les tous par défaut sauf le nom du projet et la ligne de App router car dans ce projet nous allons utiliser page router

```javascript
What is your project named? blog.alphakahere.dev
Would you like to use TypeScript? ... / Yes
Would you like to use ESLint? ... / Yes
Would you like to use Tailwind CSS? ... / Yes
Would you like to use `src/` directory? ... / Yes
Would you like to use App Router? (recommended) ... / No
Would you like to customize the default import alias (@/*)? ... No
```

Cela va automatiquement créer notre projet avec toutes les dépendances nécessaires, telles que TypeScript et même Tailwind CSS. Pour démarrer le projet, veuillez exécuter les commandes suivantes :

```javascript
cd blog.alphakahere.dev/

yarn dev 
#ou 
npm run dev
```

Visitez <http://localhost:3000> pour voir le résultat.

Avant de passer à l’etape suivante, remplacez le contenu de la page principal **index.tsx** qui se trouve dans **pages/** par le code ci-dessous:

```tsx
export default function Home() {
	return (
		<main className="py-10">
			<h1 className="text-blue-500 text-3xl text-center">
                Hello, NextJs developers
            </h1>
		</main>
	);
}
```

Et remplacez le code du fichier **globals.css** par le code ci-dessous:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Voici ce à quoi ressemble notre site maintenant

![image](https://i.imgur.com/y0ziOde.png)

### Etape 2: Configuration du dark mode avec next-themes

Installez [next-themes](https://www.npmjs.com/package/next-themes), en exécutant la commande ci-dessous

```text
yarn add next-themes
# ou
npm install next-themes
```

Par défaut, Next.js utilise les préférences du système pour définir le thème. Cependant, nous avons également besoin de basculer entre les modes clair et foncé. Pour ce faire, nous pouvons définir la stratégie **darkMode** à class dans le fichier **tailwind.config.js** en ajoutant:

```javascript
module.exports = {
darkMode: "class", 
....
}
```

C’est dans ce fichier également que nous allons déclarer toutes nos configurations globales.

Mettez à jour ce fichier en y ajoutant les couleurs dont nous en aurons besoin:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				dark: "#000",
				darkText: "#2B2C34",
				cGray: "#ced2d9",
			},
		},
	},
	plugins: [],
};
```

Ensuite, mettez à jour le fichier **\_app.tsx**

```tsx
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<ThemeProvider attribute="class">
			<Component {...pageProps} />
		</ThemeProvider>
	);
}
```

Puis, créez un composant “**ToggleModeButton.tsx**” pour la gestion du basculement entre les modes dans le dossier **src/components/** et y ajouter le code ci-dessous:

```tsx
"use client";
import React from "react";
import { useTheme } from "next-themes";
import { BsMoonFill, BsSun } from "react-icons/bs";
const ToggleModeButton = () => {
	const { systemTheme, theme, setTheme } = useTheme();
	const currentTheme = theme === "system" ? systemTheme : theme;
	return (
		<button
			onClick={() => (theme == "dark" ? setTheme("light") : setTheme("dark"))}
			className="text-black text-opacity-60  dark:"
		>
			{currentTheme === "dark" ? (
				<BsSun fontSize={24} className="text-gray-100" />
			) : (
				<BsMoonFill fontSize={24} className="text-dark" />
			)}
		</button>
	);
};

export default ToggleModeButton;
```

Il faudrait installer **react-icons** en exécutant la commande ci-dessous

```
yarn add react-icons
```

Enfin appelez le composant dans **index.tsx** et mettez à jour également le **className** de main

```tsx
import ToggleModeButton from "@/components/ToggleModeButton";

export default function Home() {
	return (
		<main className="p-10  min-h-screen bg-white dark:bg-dark">
			<ToggleModeButton />
			<h1 className="text-blue-500 text-3xl text-center">
				Hello, NextJs developers
			</h1>
		</main>
	);
}
```

Voilà la configuration est terminée et maintenant si vous cliquez sur le bouton vous verrez le changement de mode.

[basculement mode](https://www.loom.com/embed/8cdf6eb4224046169a45317ccca9220a?sid=9d1fe941-8dbe-4571-a749-777589b83e8b)

Avant de passer à l’etape suivante qui consiste à l’installation et la configuration de Sanity, créeons les composants nécessaires à la création de notre blog dans le dossier **src/componenents**.

1- Navbar.tsx: contient notre menu de navigation

```tsx
import Link from "next/link";
import React from "react";
import { useTheme } from "next-themes";
import ToggleModeButton from "./ToggleButton";

const Navbar = () => {
	const { theme } = useTheme();
	return (
		<nav className="py-3">
			<div className="app-container flex items-center justify-between">
				<div>
					<Link
						href="/"
						className="text-darkText dark:text-white text-xl leading-8 font-medium md:text-2xl xl:text-3xl"
						data-theme={theme}
					>
						alphakahere.blog
					</Link>
				</div>
				<div>
					<ToggleModeButton />
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
```

2- SocialConnect.tsx: ce composant contient les liens vers les différents réseaux sociaux

```tsx
import React from "react";
import { data } from "../../data";

const SocialConnect = ({ size }: { size: number }) => {
	return (
		<ul className="flex gap-5">
			{data.socials.map((item) => (
				<li key={item.title} className="list-none">
					<a
						href={item.url}
						target="_blank"
						className="transition-all ease-in duration-300 text-darkText dark:text-white opacity-80 hover:opacity-100"
					>
						<item.icon fontSize={size} />
					</a>
				</li>
			))}
		</ul>
	);
};

export default SocialConnect;
```

Déclarons le composant **data.ts** dans **src/**

```json
import { BsGithub, BsLinkedin, BsTwitter } from "react-icons/bs";
export const data = {
	name: "Alpha Amadou Diallo",
	socials: [
		{
			title: "Github",
			url: "https://github.com/alphakahere",
			icon: BsGithub,
		},
		{
			title: "Linkedin",
			url: "https://www.linkedin.com/in/alphakahere/",
			icon: BsLinkedin,
		},
		{
			title: "Twitter",
			url: "https://twitter.com/home",
			icon: BsTwitter,
		},
	],
	about: "Bienvenue sur mon blog, un espace où je partage mes expériences, astuces,  tutoriels, articles et également des projets sur le développement web en général. En particulier, nous aborderons le plus souvent des sujets liés à React et à son écosystème."
};
```

3- About.tsx

```tsx
import React from "react";
import SocialConnect from "./SocialConnect";
import { data } from "@/data";

const About = () => {
	return (
		<div className="app-container mt-10 xl:mt-14">
			<div className="flex flex-col items-center space-y-10 gap-10">
				<div className="flex flex-col lg:w-2/3">
					<div className="flex flex-col space-y-6 mb-10 items-center text-center">
						<h3 className="text-base text-darkText dark:text-white font-bold">
							&#128075; Hi, Je suis Alpha Amadou Diallo
						</h3>
						<h1 className="leading-10 font-bold text-2xl md:text-4xl xl:text-5xl">
							<strong className="text-violet-600 dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-blue-500 dark:to-cyan-500">
								Développeur web à Volkeno
							</strong>{" "}
						</h1>
						<div className="text-base font-normal leading-7 lg:text-lg lg:leading-8">
							<p className="text-darkText dark:text-gray-100 mb-2">
								Passionné de code, de design, de partage et
								également de nocode.
							</p>
							<p className="text-darkText dark:text-gray-100">
								{data.about}
							</p>
						</div>
					</div>
					<div className="flex flex-col items-center">
						{/* Socials medias */}
						<SocialConnect size={24} />
						<div className="mt-10">
							<a
								href="mailto:hello@alphakahere.dev"
								className="text-white font-semibold  px-5 py-2 rounded-full transition duration-300 ease-in bg-violet-600 hover:bg-violet-700 dark:bg-blue-600 dark:hover:bg-blue-700"
							>
								Contactez-moi
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
```

4- Header.tsx

```tsx
import React from "react";
import Navbar from "./Navbar";
import { useRouter } from "next/router";
import About from "./About";

const Header = () => {
	const router = useRouter();
	if (router.asPath === "/") {
		return (
			<header className="pt-2 bg-gray-100 dark:bg-dark relative  2xl:min-h-[60vh] overflow-x-hidden header border-b border-gray-200 dark:border-gray-900 pb-10">
				<div className="w-24 h-24 lg:w-96 lg:h-96 rounded-full absolute bg-violet-200 dark:bg-blue-600 left-1/2 -translate-x-1/2 top-0 lg:top-[-300px] blur-3xl" />
				<Navbar />
				<About />
			</header>
		);
	}
	return (
		<header className="text-white bg-gray-100 dark:bg-dark border-b border-gray-300 dark:border-gray-900">
			<Navbar />
		</header>
	);
};

export default Header;
```

5- Footer.tsx

```tsx
import React from "react";
import SocialConnect from "./SocialConnect";
import { BsFillHeartFill } from "react-icons/bs";

const Footer = () => {
	const currentYear = new Date().getFullYear();
	return (
		<footer className="bg-gray-100 dark:bg-dark shadow-xl shadow-gray-900 border-t border-gray-300 dark:border-gray-900 py-6 text-darkText dark:text-white text-center relative ">
			<div className="flex flex-col md:flex-row justify-between items-center app-container gap-3">
				<p>© {currentYear}. Tous Droits Réservés.</p>
				<SocialConnect size={20} />
				<div className="flex items-center gap-1">
					<p>Développé avec passion</p>
					<BsFillHeartFill className="inline-block text-pink-600" /> par
					<a href="#" className="hover:underline underline-offset-4">
						alphakahere
					</a>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
```

6- Layout.tsx:

```tsx
import React, { ReactNode } from "react";
import { Preahvihear } from "next/font/google";
import Head from "next/head";
import { data } from "@/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const preahvihear = Preahvihear({ subsets: ["latin"], weight: ["400"] });

type Props = {
	children: ReactNode;
};

const Layout = ({ children }: Props): JSX.Element => (
	<>
		<Head>
			<title>Blog alphakahere.dev</title>
			<meta name="description" content={data.about} />
			<meta name="viewport" content="width=device-width, initial-scale=1" />
			<link rel="icon" href="/favicon.ico" />
		</Head>
		<div className={`bg-white dark:bg-dark ${preahvihear.className}`}>
			<Header />
			<main className="overflow-x-hidden app-container  min-h-[86vh] py-14">
				{children}
			</main>
			<Footer />
		</div>
	</>
);

export default Layout;
```

- Dans ce fichier, nous appelons le Header et le Footer pour ne que nous soyons obligés de les appeler partout.
- Nous avons également changer notre police en “Preahvihear” en utilisant [next-font](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts)

Mettez à jour la page principale index.tsx en appelant le composant **Layout.tsx**

```tsx
import Layout from "@/components/Layout";

export default function Home() {
	return (
		<Layout>
			<h1 className="text-darkText dark:text-white text-xl leading-7 font-bold lg:text-2xl lg:leading-10 mb-3">
				Tutoriels et articles
			</h1>
		</Layout>
	);
}
```

Et le fichier **globals.css** comme ceci:

```css
.app-container {
	@apply container mx-auto max-w-screen-2xl  px-3 md:px-6 lg:px-10 2xl:px-16;
}
.header {
	background-image: url("../assets/grid.svg");
}

/**** Scroolbar ****/
/* width */
html::-webkit-scrollbar {
	width: 8px;
}

/* Track */
html::-webkit-scrollbar-track {
	box-shadow: inset 0 0 5px transparent;
	border-radius: 10px;
}

/* Handle */
html::-webkit-scrollbar-thumb {
	background: rgb(30 64 175);
	border-radius: 10px;
}
```

Dans ce fichier nous avons juste créer en première position un container , appliquer un background à notre header et customiser le scroolbar de notre blog

Vous pouvez trouvez télecharger les images utilisés dans ce tutoriel [ici](https://github.com/alphakahere/blog.alphakahere.dev/tree/main/src/assets)

Tadam voilà maintenant à quoi notre site ressemble en mode dark

![image illustratif](https://i.imgur.com/jWPHY9I.png)

### Etape 3: Installation et configuration de Sanity Studio

la prémiere étape pour le faire constiste à installer Sanity CLI globalement en exécutant la commande ci-dessous:

```javascript
npm install -g @sanity/cli
```

Maintenant, allez dans le dossier racine de l'application next.js que vous avez créée, et exécutez la commande suivante:

```javascript
sanity init
```

Vous verrez à l’ecran ces différents prompts

```javascript
✔ Fetching existing projects
? Select project to use (Use arrow keys)
❯ Create new project
```

Choisissez create new project et entrer **blog_studio** comme nom du projet.

Ensuite, vous aurez ces différents prompts

```javascript
? Use the default dataset configuration? Yes
✔ Creating dataset
? Would you like to add configuration files for a Sanity project in this Next.js folder? No
? Project output path: /home/alphakahere69/Documents/blog/blog.alphakahere.dev/studio
? Select project template Blog (schema)
? Do you want to use TypeScript? Yes
```

Répondez oui à toutes les questions sauf pour l’ajout des fichiers de configurations de Sanity au projet, et sélectionnez la template de Blog pour ne pas pas récreer toute la roue

Si l'opération est terminée, vous aurez un nouveau dossier **blog_studio** que je vais renommer en **studio** dans la racine du projet avec un node_modules,sanity,schemas,… .

![img](https://i.imgur.com/5Z2BzH7.png)

Modifiez le **.gitignore** pour ne pas pusher le node_modules de sanity en enlevant juste le slash devant le node_modules

```javascript
# dependencies
node_modules
```

Maintenant vous pouvez lancer le serveur local de sanity en executant ces commandes

```javascript
cd studio 
yarn start
```

Cliquez sur le lien <http://localhost:3333/> pour l’ouvrir

Après authentification vous serez automatiquement redirigé vers votre studio

![studio](https://i.imgur.com/I6YkAMt.png)

### **Etape 4: Création des shémas**

Pour ce blog, on a besoin que 3 schemas uniquement pour le blog.

Les schemas representent en quelles que sortes nos modèles, ils nous permettent de décrire le type d'éléments que nous allons utiliser et la structure de nos donnees

Les schemas pour ce blog sont: post, tag et author qui est facultatif

Dans le dossier **studio**/**schemas/**, vous verrez qu’actuellement on a 3 shemas(post,category, et author) de type document . Renommez le schéma **category** par **tag** et modifiez également le name par “tag” et le title par “Tag” code ci-dessous:

```typescript
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'tag',
  title: 'Tag',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
  ],
})
```

Puis vous ouvrez le fichier i**ndex.ts** qui se trouve dans **schemas/** et vous changez category par tag comme ceci

```typescript
import blockContent from './blockContent'
import tag from './tag'
import post from './post'
import author from './author'

export const schemaTypes = [post, author, tag, blockContent]
```

Pour le document **post**

```typescript
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 100,
      },
    }),
    defineField({
      name: 'except',
      title: 'Except',
      type: 'string',
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'url',
    }),
    defineField({
      name: 'demo',
      title: 'Demo',
      type: 'url',
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'reference', to: {type: 'tag'}}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
    }),
    defineField({
      name: 'isPublished',
      title: 'isPublished',
      type: 'boolean',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
    }),
  ],
  initialValue: () => ({
    updatedAt: new Date().toISOString(),
  }),
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },
})
```

On vient de definir nos schémas

- **name**: pour identifier le schéma de facon unique
- **title**: pour l’attribuer un titre qui sera visible dans notre studio
- **type**: pour definir le type du schéma, qui est “document” dans notre cas
- **fields**: contient tous les champs de votre document

Voyons de plus près les champs

- **slug** de type slug, le type slug nous permettra de génerer automatiquement un slug en se basant de la source que nous avons defini dans notre schéma, par exemple dans notre cas c’est le titre qui est la source donc si vous avez un post ayant comme titre **Mon meilleur article** vous aurez comme slug **mon-meilleur-article**
- **tags** font references au document tag
- **demo** et **source** vont contenir respectivement le lien du demo et du code source de notre projet
- **isPublished** pour definir si le post est publié ou pas
- **except** pour le text descriptif de notre post
- **mainImage** pour l’image principal
- **body** de type blockContent(block type) qui nous permet de gérer du contenu structuré tels que du texte enrichi et des composants reutisables. La manipulation de ce type fera l’objet d’un autre tutoriel.

Pour le document **author**, pas besoin de modification

Bon Enregistrez tous et revenez sur le serveur local de Sanity, vous verrez vos changements.

Ajouter des données pour chaque schéma avant de continuer en sélectionnant le document concerné.

Une petite vidéo montrant comment ajouter des données

[video pour ajouter des données](https://www.loom.com/embed/9e3e39c250194a978e946308aa37702f?sid=6b4ff745-b843-4592-8e20-67f2d1aa22b0)

## **Etape 5: Récupération des données avec GROQ**

[Groq](https://www.sanity.io/docs/groq) est un langage de requête conçu par sanity pour interagir avec la base de donée de [sanity.io](http://sanity.io)

Pour cette étape nous devons commencer par créer notre client(fichier qui contient la configuration recquise pour communiquer avec l’api de sanity) . Avant de le créer, installons ces modules

```text
yarn add next-sanity @sanity/image-url
```

```typescript
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
//sanity image nous permet de génerer des liens pours les images de sanity Studio

export const client = createClient({
	projectId: "g3qciuuu",
	dataset: "production",
	apiVersion: "2023-09-20",
	useCdn: true,
	token: process.env.SANITY_STUDIO_TOKEN,
});

const builder = imageUrlBuilder(client);

export const urlFor = (source:any) => builder.image(source);
```

- Pour récupérer le **projectId,** allez vers votre espace [sanity.io](http://sanity.io) puis choisissez votre projet et copiez le projectId de votre projet.
- **Dataset**: est un espace de travail isolé qui contient des ensembles de documents. Chaque dataset peut être considéré comme un environnement de travail indépendant où vous pouvez gérer vos contenus, vos configurations et vos schémas. Les noms courants sont production et développement.
- Pour l’**api version**, utiliser la date du jour sous format “YYYY-MM-DD”
- En activant la fonction **useCdn** dans Sanity, permet à votre site ou votre application de profiter de la mise en cache offerte par le réseau de diffusion de contenu (CDN) de Sanity. Cela a pour effet de réduire le temps de chargement des contenus pour les visiteurs, ce qui est particulièrement avantageux pour les sites ou applications nécessitant un affichage rapide des données, où une mise à jour en temps réel n’étant pas une priorité absolue.
- **token** permet de definir une couche de sécurité pour l’accès à vos données à partir de l’Api de Sanity

Pour créer votre token d’authorization, allez sur votre espace [sanity.io](http://sanity.io) et choisissez votre projet puis:

- Cliquer sur Api
- Dérouler vers le bas
- Cliquez sur le bouton Add API token
- Assignez lui un nom
- Choisissez les permissions
- Cliquez sur Save

Vous verrez automatiquement votre token que vous pouvez copiez et declarer le dans le fichier .env.local, pour définir une variable d’environnement vous pouvez vous referer à la [documentation](https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables)

==N’oubliez pas de préfixer toutes vos variables d’environnement utilisées par Sanity par le mot clé== **==SANITY_STUDIO\_==** ==pour que Sanity puisse les lire.==

Voyons maintenant comment récupérer les postes

Dans la page principal index.tsx faudrait mettre à jour le code de votre page comme ceci

```tsx
import Layout from "@/components/Layout";
import { client } from "@/lib/client";
import { Post } from "@/lib/type";

export default function Home({ posts }: { posts: Post[] }) {
	console.log({ posts });
	return (
		<Layout>
			<h1 className="text-darkText dark:text-white text-xl leading-7 font-bold lg:text-2xl lg:leading-10 mb-3">
				Tutoriels et articles
			</h1>
		</Layout>
	);
}
export const getServerSideProps = async () => {
	
	const query = `*[_type == "post" && isPublished == true] | order(publishedAt desc){slug, mainImage, title, except,publishedAt, "tags": tags[]->title,"estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ) }`;
	//Cette requête permet de récuperer tous les documents de type post qui ont été publiés et dont l'ordre est du plus recent post au plus ancien	
	//Dans les crochets nous avons tous simplement listés les propriétés que nous voulons recuperer
	
const posts = await client.fetch(query);
	return {
		props: { posts },
	};
};
```

Vous serez obligé de déclarer le type de notre objet Post vu que nous utilisons du ts, pour cela ajouter un fichier type.ts dans  et ajouter le code ci-dessous:

```typescript
export interface Post {
	_id: string;
	slug: {
		current: string;
		type: "slug";
	};
	title: string;
	source: string;
	demo: string;
	body: any;
	except: string;
	mainImage: string;
	tags: string[];
	estimatedReadingTime: number;
	updatedAt: string;
	publishedAt: string;
}
```

La variable estimatedReadingTime: contient la valeur du temps de lecture estimé qui est calculé lors de l’exécution de notre requête.

Visualisez la console, pour voir les postes récupérés\
\
![img](https://i.imgur.com/o2iJtw0.png)

L’objectif suivant sera d'afficher les données dans des cards, pour le faire:

Créez deux composants **ListPost.tsx** et **PostItem.tsx** dans components/posts/

```tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiClock } from "react-icons/fi";
import { Post } from "@/lib/type";
import { urlFor } from "@/lib/client";

const PostItem = ({ post }: { post: Post }) => {
	const { title, mainImage, except, slug, tags, estimatedReadingTime } = post;
	return (
		<article className="border bg-slate border-gray-300 hover:border-gray-400 shadow-sm dark:border-gray-700 hover:dark:border-gray-800 rounded-lg transition-all ease-out duration-300">
			<Link href={`/${slug.current}`} className="rounded-lg text-dark dark:text-white">
				<div className="w-full mb-4 relative">
					<Image
						className="rounded-t-lg w-full object-cover"
						src={urlFor(mainImage).url()}
						alt={title}
						width={200}
						height={200}
						loading="lazy"
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					/>
				</div>
				<div className="p-3">
					<div className="flex items-center justify-between  text-sm mb-2 text-gray-600 dark:text-gray-400">
						<ul className="flex space-x-1 ">
							{tags?.slice(0, 3)?.map((tag, i) => (
								<li className="text-sm" key={i}>
									#{tag}
								</li>
							))}
						</ul>
						<div className="flex items-center gap-2">
							<FiClock />
							<span>{estimatedReadingTime} mins</span>
						</div>
					</div>
					<div className="mt-3 ">
						<h3 className="text-lg font-semibold leading-7 text-darkText dark:text-white">{title}</h3>
						<div className="mt-2">
							<p className="text-base text-gray-600 font-normal  dark:text-gray-300">{except}</p>
						</div>
					</div>
				</div>
			</Link>
		</article>
	);
};

export default PostItem;
```

```tsx
import React from "react";
import PostItem from "./PostItem";
import { Post } from "@/lib/type";

const ListPost = ({ posts }: { posts: Post[] }) => {
	if(posts?.length > 0){
		return (
			<div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
				{posts.map((item, i) => (
					<PostItem key={item.slug.current} post={item} />
				))}
			</div>
		);
	}
	return <p className="text-center text-2xl pt-20">Aucune donnée trouvée !</p>
};

export default ListPost;
```

Ensuite appelez ListPost dans index.tsx comme ceci

```tsx
export default function Home({ posts }: { posts: Post[] }) {
	return (
		<Layout>
			<h1 className="text-darkText dark:text-white text-xl leading-7 font-bold lg:text-2xl lg:leading-10 mb-3">
				Tutoriels et articles
			</h1>
			<ListPost posts={posts}/>
		</Layout>
	);
}
.....
```

Enregistrez et lancez le serveur local de next puis cliquer sur le localhost:3000, si vous obtenez cette erreur

![erreur img](https://i.imgur.com/mAzdhBl.png)

il suffit juste de mettre à jour le fichier next.config.js pour déclarer le nom de domaine des images provenants de sanity

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "cdn.sanity.io",
				pathname: "/**",
			},
		],
	},
};

module.exports = nextConfig
```

Wow, tout est bon maintenant, nous voyons les postes

![postes img](https://i.imgur.com/Sg4U15s.png)

### Etape 7: Afficher le contenu des postes et les postes relatifs

Collez ce code dans le fichier index.tsx que vous allez créer dans **src/pages/\[slug]/**

```tsx
import Image from "next/image";
import React from "react";
import Avatar from "../../assets/avatar.png";
import Layout from "@/components/Layout";
import { client, urlFor } from "../../lib/client";
import { Post } from "@/lib/type";
import Link from "next/link";
import Head from "next/head";
import { formatDate } from "@/lib/utils";
import ListPost from "@/components/posts/ListPost";

const Page = ({ post }: { post: Post & { related: Post[] } }) => {
	const { title, mainImage, body, estimatedReadingTime, tags, publishedAt, source, demo } = post;
	const { related } = post;
	return (
		<Layout>
			<Head>
				<title>{post.title}</title>
			</Head>
			<div className="mb-16">
				<div className="text-darkText dark:text-white">
					<div className="mb-3">
						<h1 className="text-xl lg:text-2xl 2xl:text-3xl text-center mb-2 font-semibold">{title}</h1>
						<ul className="flex flex-wrap space-x-2 justify-center mt-2">
							{tags?.map((tag, i) => (
								<Link
									href={`/tags/${tag}`}
									className="text-sm text-gray-500 dark:text-gray-400 dark:hover:text-gray-200 hover:text-gray-700"
									key={i}
								>
									#{tag}
								</Link>
							))}
						</ul>
					</div>
					<div className="flex items-center justify-between mb-3">
						<div className="flex items-center space-x-3">
							<div className="w-14 h-14 bg-gradient-to-tr from-sky-300 via-fuchsia-500 to-purple-500 dark:from-sky-300 dark:via-blue-500 dark:to-cyan-400 rounded-full">
								<Image
									src={Avatar}
									alt="avatar"
									width={150}
									height={150}
									className="w-14 h-14 rounded-full"
								/>
							</div>
							<div>
								<h3>@alphakahere</h3>
								<p className="text-gray-500 dark:text-gray-400">{formatDate(publishedAt)}</p>
							</div>
						</div>
						<div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
							<h5>{estimatedReadingTime} mins</h5>
						</div>
					</div>
					<div className="mb-8">
						<Image
							className="rounded-lg w-full lg:max-h-[60vh] object-cover mb-4"
							src={urlFor(mainImage).url()}
							alt="project"
							width={200}
							height={500}
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 33vw"
						/>
						<div className="flex items-center justify-center mb-3 gap-3">
							{source && (
								<a
									href={source}
									className="text-white font-semibold px-5 py-2 rounded-lg transition duration-300 ease-in bg-violet-600 hover:bg-violet-700 dark:bg-blue-600 dark:hover:bg-blue-700"
									target="_blank"
									rel="noopener noreferrer"
								>
									Code
								</a>
							)}
							{demo && (
								<a
									href={demo}
									className="text-white font-semibold  px-5 py-2 rounded-lg transition duration-300 ease-in bg-violet-600 hover:bg-violet-700 dark:bg-blue-600 dark:hover:bg-blue-700"
									target="_blank"
									rel="noopener noreferrer"
								>
									Demo
								</a>
							)}
						</div>
					</div>

					<div className="text-lg leading-8 mb-2 font-normal text-darkText dark:text-cGray">{JSON.stringify(body)}</div>
				</div>
			</div>
			<div className="border-t border-gray-300 dark:border-gray-900 pt-10">
				<ListPost posts={related} />
			</div>
		</Layout>
	);
};

export const getStaticPaths = async () => {
	const query = `*[_type == "post"] {
	  slug {
		current
	  }
	}
	`;

	const posts = await client.fetch(query);

	const paths = posts.map((post: Post) => ({
		params: {
			slug: post.slug.current,
		},
	}));

	return {
		paths,
		fallback: "blocking",
	};
};

export const getStaticProps = async ({ params: { slug } }: { params: { slug: string } }) => {
	const query = `*[_type == "post" && slug.current == '${slug}'][0]{slug, mainImage, title,body,publishedAt,source, demo, "tags": tags[]->title,"estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ),"related": *[_type == "post"  && slug.current != '${slug}' && isPublished == true && count(tags[@._ref in ^.^.tags[]._ref]) > 0]| order(publishedAt desc)[0..2]{slug, mainImage, title, except,publishedAt, "tags": tags[]->title,"estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ) }}`;
	const post = await client.fetch(query);

	return {
		props: { post },
	};
};

export default Page;
```

![detail poste](https://i.imgur.com/cE7pZLV.png)

Pour mieux maîtriser les requêtes de sanity, vous pourrez lire cet article <https://www.sanity.io/docs/how-queries-work>

### **Etape 8: Afficher les articles par tags**

Créons la page pour les tags dans **pages/tags/\[slug]/index.tsx**

```tsx
import Layout from "@/components/Layout";
import ListPost from "@/components/posts/ListPost";
import { client } from "@/lib/client";
import { Post } from "@/lib/type";
import Head from "next/head";
import React from "react";

const page = ({ posts, slug }: { posts: Post[]; slug: string }) => {
	return (
		<Layout>
			<Head>
				<title>{`Liste des tutoriels ${slug}`}</title>
			</Head>
			<h1 className="text-darkText dark:text-white text-xl leading-7 font-bold lg:text-2xl lg:leading-10 mb-5">
				Liste des tutoriels pour <span className="uppercase text-blue-500">{slug}</span>
			</h1>
			<ListPost posts={posts} />
		</Layout>
	);
};

export const getStaticPaths = async () => {
	const query = `*[_type == "post"] {
	  slug {
		current
	  }
	}
	`;

	const posts = await client.fetch(query);

	const paths = posts.map((post: Post) => ({
		params: {
			slug: post.slug.current,
		},
	}));
	return {
		paths,
		fallback: "blocking",
	};
};

export const getStaticProps = async ({ params: { slug } }: { params: { slug: string } }) => {
	const query = `*[_type == "post" && isPublished == true && references(*[_type == "tag" && title == '${slug}']._id)]| order(publishedAt desc){slug, mainImage, title, except,publishedAt, "tags": tags[]->title,"estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ) }`;
	const posts = await client.fetch(query);

	return {
		props: { posts, slug },
	};
};

export default page;
```

Là on a récupéré les articles par tags en utilisant les références, maintenant si vous cliquez sur les tags dans le Détail d’un post, vous serez automatiquement redirigé sur cette page contenant les articles correspondants.

![img tag](https://i.imgur.com/oR3sbWi.png)

Voilà ! Vous avez créé avec succès un blog dynamique en utilisant Sanity et Next.js. J'espère que vous vous etes bien amusés avec moi.

Dans la prochaine partie nous allons voir

- Le type blockContent et comment le customiser
- Comment afficher le contenu en utilsant PortableText de React
- Comment mettre en evidence le code input
- Comment créer un bouton pour copier du code
- Et enfin comment partager les postes sur les reseaux sociaux
