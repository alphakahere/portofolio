---
title: "Introduction à React JS"
excerpt: "React est la bibliothèque JavaScript la plus populaire pour la construction des interfaces utilisateur. Elle a été développée par Facebook et lancée en 2013 en tant que projet open source."
publishedAt: 2024-04-13
tags: [web, javascript, react, reactserie]
cover: /images/blog/introduction-a-react-js/cover.png
---

Hello les amis devs, bienvenue dans cet article dans lequel  nous allons voir ensemble :

1. Qu’est-ce que React ?
2. À quoi sert React ?
3. Qui utilise React ?
4. Quelles sont les caractéristiques de React ?
5. Pourquoi  React ?
6. Quels sont les prérequis pour l'apprendre ?

## Qu’est-ce que React ?

React est la libraire JavaScript la plus populaire pour la construction des interfaces utilisateurs. Elle a été développée par Facebook et lancé en 2013 en tant que projet open source, React a gagné très rapidement en popularité en raison de sa simplicité, de sa flexibilité et de sa performance. Actuellement, React est maintenue par Facebook et une communauté de développeurs individuels et d’organisations.

## À quoi sert React ?

React est une bibliothèque JavaScript spécifiquement conçue pour faciliter la création d'interfaces utilisateur interactives pour les applications web. De plus, React va au-delà grâce à son framework React Native, elle offre la possibilité de développer des applications mobiles cross-platform. La **principale fonction** de React est de simplifier le processus de création d'interfaces utilisateur interactives. Les composants réutilisables et sa structure claire en font un outil idéal pour développer des interfaces riches et dynamiques.

## Qui utilise React ?

Plusieurs grandes entreprises célèbres comme Instagram, Whatshap, AirBnb, Netflix, Paypal, Twitter, Dropbox, Tesla ou encore Facebook utilisent **ReactJs** pour la création de leur **interface web**.

## Les caractéristiques de React ?

Le fait que React soit la bibliothèque la plus populaire n’est pas du hasard, sachez que React nous offre des puissantes fonctionnalités qui le rendent plus rapide et prêt pour la production. Voici quelques caractéristiques de React.

##### 1- JSX (JavaScript syntax Extension) :

**JSX** est une extension syntaxique pour JavaScript qui vous permet d’écrire du HTML dans des fichiers JavaScript, facilitant ainsi la création des composants.

```jsx
import React from "react";

const App = () => {
  return <h1>Bonjour, Bienvenue!</h1>
}

export default App;
```

Bon voici à quoi ressemble un code JSX, ce drôle de syntaxe n'est ni du HTML, ni du JavaScript mais du JSX.

##### 2- Virtual Dom (Dom virtuel)

Dans le passé, utiliser le vrai DOM (Document object Model) est vraiment pénible, le fait est que c’est très difficile même pour des développeurs expérimentés de manipuler le DOM.

React a résolu ce problème en fournissant le Virtual Dom (représentation virtuelle du dom) qui agit en tant qu’agent entre le développeur et le réel DOM. Il permet de minimiser les mises à jour réelles, améliorant ainsi les performances et la rapidité de l’application.

![](/images/blog/introduction-a-react-js/1.png)

##### 3- Composants

Les composants sont simplement des fonctions qui retournent une section de votre interface. Un composant peut être réutilisé  dans différents endroits de votre application. Les composants favorisent la maintenabilité du code. C’est pour cela qu’il est important de les maitriser, car c’est l’une des **magies** de React comme j’aime les appelés.

![](/images/blog/introduction-a-react-js/2.png)

##### 4- Liaison de données à sens unique :

Comme son nom l’indique, il s'agit d'un flux unidirectionnel. Les données dans React ne circulent que dans une seule direction, c'est-à-dire qu'elles sont transférées du haut vers le bas, des composants parents vers les composants enfants. Les propriétés (props) du composant enfant ne peuvent pas renvoyer les données à son composant parent, mais elles peuvent communiquer avec les composants parents pour modifier les états en fonction des entrées fournies. Il s'agit d'un concept puissant, car il conduit à une application plus prévisible et crée une source unique de vérité, de sorte que toute modification de l'état du parent se propage à tous ses enfants de manière cohérente.

![](/images/blog/introduction-a-react-js/3.png)

## Pourquoi  React ?

##### 1- Facile à apprendre

Toute personne ayant des connaissances de base en programmation peut facilement apprendre React.

##### **2- Composants réutilisables**

La réutilisation des composants en React permet de développer votre application de manière rapide, efficace et très maintenable. C'est pour cela qu'il est crucial pour tout développeur  React  ou tout développeur qui  apprend React de les maitriser, car en React tout est composant.

##### **3- Performances améliorées**

Grâce au DOM virtuel de React, le rendu des pages peut se faire plus rapidement. En utilisant une bibliothèque de routage comme React Router, vous aurez différentes pages rendues sans aucun rechargement de page.

##### 4- Polyvalence de React

React JS nous permet de créer des applications natives cross-platform en utilisant son framework React Native, donc si vous aspirez à faire du mobile par la suite, React est votre meilleur partenaire. Grâce à son framework Next.js, React nous permet  également d'effectuer des rendus côté serveur favorisant l'optimisation SEO, ce qui vient également combler l'une des faiblesses de ReactJS.

##### 5- La Communauté de React

La popularité de React est à l'origine d'une communauté de plus en plus importante, ce qui signifie qu'il existe une tonne de ressources pour vous aider à développer vos compétences.

## Pré-requis pour apprendre React

Pour apprendre React, il faut d'abord avoir une bonne compréhension de HTML, CSS et JavaScript. Comme React est une bibliothèque JavaScript et qu'il utilise la plupart de ses concepts, il faut vraiment en comprendre les principaux en général et en particulier les fonctionnalités modernes d'ECMAScript 6 (ES6 ou JavaScript 2015). En plus de cela, une connaissance des gestionnaires de paquets node (NPM, Yarn,...).
