---
title: "Installation de React"
excerpt: "Dans ce tutoriel, nous allons apprendre comment installer votre première application React"
publishedAt: 2024-04-18
tags: [web, javascript, react, reactserie]
cover: /images/blog/installation-de-react/cover.png
---

Bienvenue dans ce tutoriel sur l'installation de votre première application React ! React est l'une des bibliothèques JavaScript les plus populaires pour la construction d'interfaces utilisateur interactives et dynamiques. Avant de plonger dans le monde passionnant de React, nous devons nous assurer que votre environnement de développement est prêt à l'emploi.

Tout d'abord, il est crucial de vérifier que [Node.js](https://nodejs.org/en/download/current) est installé sur votre ordinateur. Node.js est une plateforme logicielle permettant d'exécuter du code JavaScript côté serveur. Non seulement il nous permettra de développer des applications React, mais il nous fournira également npm (Node Package Manager), un outil essentiel pour installer et gérer les dépendances de nos projets.

Pour vérifier si Node.js est installé sur votre ordinateur, exécutez la commande ci-dessous dans votre terminal :

```
node -v
```

S'il est installé, la  commande ci-dessus devrait vous indiquer quelle version de Node.js est actuellement installée sur votre ordinateur. Dans le cas contraire, suivez le guide d'installation de Node.js pour votre système d'exploitation.

Une fois Node.js installé, nous avons deux options principales pour créer notre application React : Create React App (CRA) et Vite.

**Create React App (CRA)** : Il s'agit d'un outil officiel développé par l'équipe React. CRA simplifie considérablement le processus de création d'un nouveau projet React en générant une structure de projet préconfigurée avec les outils et les configurations recommandés. Cela nous permet de démarrer rapidement le développement de notre application sans avoir à nous soucier de la configuration initiale.

**Vite** : Une autre option est d'utiliser Vite, un outil de développement rapide pour la création d'applications web modernes. Contrairement à CRA, Vite tire parti des fonctionnalités de build natives des navigateurs modernes pour offrir des temps de compilation plus rapides et une expérience de développement plus fluide. Il est particulièrement adapté aux projets nécessitant une haute performance et une réactivité instantanée.

Dans ce tutoriel, nous explorerons ces deux options d'installation :

## Installation à l'aide de CRA

Pour l'installer, exécutez les commandes ci-dessous

```javascript
npx create-react-app my-app
cd my-app
npm start
```

Ouvrez ensuite <http://localhost:3000/> pour voir votre application.

![](/images/blog/installation-de-react/1.png)

## Installation à l'aide de Vite

Avec npm :

```
npm create vite@latest
```

Avec yarn :

```
yarn create vite
```

L'installeur vous demandera alors le modèle à utiliser et on va sélectionner "react", et dans le second choix, on va utiliser "JavaScript".

Une fois l'installation terminée, placez-vous dans le dossier de votre projet, puis exécuter `yarn install` ou `npm install` pour installer **node** en fonction du gestionnaire de paquet que vous avez utilisé.

Exécutez ensuite la commande `yarn dev` ou `npm dev` pour lancer votre serveur local.

Vous pouvez visualiser alors la page sur [http://localhost:5173](http://localhost:5173/)

![](/images/blog/installation-de-react/2.png)

Vous pouvez également spécifier directement le nom du projet et le modèle que vous souhaitez utiliser via des options de ligne de commande supplémentaires. Dans notre cas par exemple, vous pouvez exécuter :

```javascript
# npm
npm create vite@latest my-app -- --template react

# yarn
yarn create vite my-app --template react
```

Si vous préférez démarrer rapidement sans avoir à configurer quoi que ce soit sur votre ordinateur, une excellente option est d'utiliser l'éditeur en ligne [**CodeSandbox**](https://codesandbox.io/).
