---
title: "Maîtriser l'opérateur de diffusion de JavaScript"
excerpt: "Dans ce tutoriel, nous explorerons l'une des fonctionnalités clés de JavaScript ES6 : la destructuration (spread opretor en anglais), et comment l'utiliser efficacement dans votre code."
publishedAt: 2024-05-09
tags: [web, javascript]
cover: /images/blog/maitriser-l-operateur-de-diffusion-de-javascript/cover.png
---

Le  Spread operator de JavaScript (...)  permet de copier  tout ou une partie d'un tableau ou d'un objet existant dans un autre tableau ou objet. Il est souvent utilisé dans le contexte de l'immutabilité des données, c'est-à-dire la pratique de ne pas modifier les données d'origine, mais plutôt de créer de nouvelles instances avec les modifications nécessaires.

### Comment l'utiliser avec les tableaux ?

Spread operator peut simplifier les tâches courantes avec les tableaux. Par exemple, supposons que nous avons deux tableaux et que nous voulons les concatener

```javascript
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const combinedArray = [...array1, ...array2]; 

console.log(combinedArray);
// [1, 2, 3, 4, 5, 6]
```

Il n'y a pas grand-chose à faire. En utilisant le symbole `...`, toutes les valeurs des deux premières collections ont été affectées à la troisième collection. Avec l'ancienne methode pour concatener les deux tableaux :

```javascript
const combinedArray = array1.concat(array2) ;
console.log(combinedArray);
// [1, 2, 3, 4, 5, 6]
```

**Un second cas d'utilisation:** supposons que nous avons un tableau d'objet et que nous voulons ajouter un autre objet au tableau :

```javascript
// list users
const users = [
  {id: 1, name: "Alpha Diallo"}, 
  {id: 1, name: "Fatou Sow"}
]
```

Voici comment vous pouvez utiliser l'ancienne méthode **push** pour ajouter un nouvel objet, `const newUser = {id:3, name: "Boubacar"}`, à notre tableau contenant la liste des utilisateurs :

```javascript
users.push(newUser) 
console.log(users)
// [{id: 1, name: "Alpha Diallo"}, {id: 1, name: "Fatou Sow"},{id:3, name: "Boubacar"}]
```

En utilisant cette méthode, on modifie le tableau initial `users` que nous pourrions conserver, par contre avec l'opérateur de diffusion, vous pouvez créer un nouveau tableau à partir de celui qui existe déjà et y ajouter un nouvel élément à la fin, sans modifier le tableau initial.

```javascript
const updateUsers = [...users, newUser]
console.log(users)
// [{id: 1, name: "Alpha Diallo"}, {id: 1, name: "Fatou Sow"}]

console.log(updateUsers)
// [{id: 1, name: "Alpha Diallo"}, {id: 1, name: "Fatou Sow"},{id:3, name: "Boubacar"}]
```

Créer des copies de données au lieu de modifier les données existantes peut aider à prévenir les changements inattendus. En JavaScript, lorsque vous créez un objet ou un tableau et que vous l’affectez à une autre variable, vous ne créez pas réellement un nouvel objet, vous passez une référence.

Prenez cet exemple, dans lequel un tableau est créé et assigné à une autre variable :

```javascript
// Create an Array
const originalArray = ['one', 'two', 'three']

// Assign Array to another variable
const secondArray = originalArray
```

Supprimer le dernier élément du deuxième tableau modifiera le premier :

```javascript
// Remove the last item of the second Array
secondArray.pop()

console.log(originalArray) // ["one", "two"]
```

Spread vous permet de faire une copie superficielle d’un tableau ou d’un objet, ce qui signifie que toutes les propriétés de haut niveau seront clonées, mais que les objets imbriqués seront toujours passés par référence. Pour les tableaux ou objets simples, une copie superficielle peut suffire.

Si vous écrivez le même exemple de code mais copiez le tableau avec spread, le tableau original ne sera plus modifié :

```javascript
// Create an Array
const originalArray = ['one', 'two', 'three']

// Use spread to make a shallow copy
const secondArray = [...originalArray]

// Remove the last item of the second Array
secondArray.pop()

console.log(originalArray) //["one", "two", "three"]
```

Spread peut également être utilisé  pour créer un tableau à partir d’une chaîne de caractères :

```javascript
const string = 'hello'

const stringArray = [...string]

console.log(stringArray) // ["h", "e", "l", "l", "o"]
```

### Spread avec objets

Lorsqu’on travaille avec des objets, spread peut être utilisé pour copier, mettre à jour et fusionner les objets.

#### Copie d'objets

De manière similaire aux tableaux, le spread operator peut être utilisé pour créer une copie d'un objet sans modifier l'original.

```javascript
const originalObj = { x: 1, y: 2 };
const copiedObj = { ...originalObj };
```

`copiedObj` est maintenant une copie de `originalObj`.

#### Ajout et modification de  propriétés

Le spread operator peut être utilisé pour ajouter de nouvelles propriétés à un objet existant ou pour remplacer des propriétés existantes.

```javascript
const obj = { a: 1, b: 2 };
const newObj = { ...obj, c: 3 }; // Ajoute une nouvelle propriété
const updatedObj = { ...obj, b: 20 }; // Remplace la valeur de la propriété b
```

Dans cet exemple `newObj` aura une propriété supplémentaire `c`, tandis que `updatedObj` aura la valeur de la propriété `b` mise à jour.

Il est également possible d'utiliser le spread operator avec les objets imbriqués. Voici un exemple pour illustrer cela :

Supposons que nous avons un objet `person` avec des propriétés et un objet `address` imbriqué à l'intérieur :

```javascript
const person = {
  name: 'John Doe',
  age: 30,
  address: {
    city: 'Dakar',
    country: 'Senegal'
  }
};
```

Maintenant, si nous voulons créer une nouvelle personne avec le même nom et âge mais avec une adresse différente (disons que nous voulons changer juste la ville), nous pouvons utiliser le spread operator pour accomplir cela :

```javascript
const newAddress = {
  city: 'Mbour',
  country: 'Senegal'
};

const updatedPerson = {
  ...person,
  address: {
    ...person.address,
    ...newAddress
  }
};

console.log(updatedPerson);
```

Si vous essayez d’ajouter un nouvel élément à l’adress, il écrasera les champs existants :

```javascript
const updatedPerson = {
  ...person,
  address: {
    ...newAddress
  }
};

console.log(updatedPerson);
```

### Comment combiner le spread operator avec la déstructuration ?

Dans le tutoriel précédent, nous avons vu l'application de la déstructuration en JavaScript. Voyons maintenant comment nous pouvons combiner la déstructuration et l'opérateur spread :

```javascript
const person = {
  name: 'John Doe',
  age: 30,
  city: 'Dakar',
  country: 'Senegal'
};

const {name, ...rest} = person;
console.log(name, rest);
```

Si vous exécutez ce code, vous verrez que `name` contiendra `'John Doe'`, tandis que `rest` contiendra un objet avec les propriétés `age`, `city` et `country`, ayant respectivement les valeurs `30`, `'New York'` et `'USA'`

Sachez qu'en utilisant le spread operator, vous pouvez maintenir l'intégrité des données d'origine tout en apportant des modifications ou des extensions, ce qui favorise un style de programmation plus sûr et plus prévisible, surtout dans les environnements où l'immutabilité est valorisée, comme dans les applications React ou Redux.
