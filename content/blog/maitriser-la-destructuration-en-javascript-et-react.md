---
title: "Maîtriser la destructuration en JavaScript et React"
excerpt: "Dans ce tutoriel, nous explorerons l'une des fonctionnalités clés de JavaScript ES6 : la destructuration (ou destructuring en anglais), et comment l'utiliser efficacement dans votre code."
publishedAt: 2024-04-24
tags: [web, javascript, react, reactserie, react-prerequisite]
cover: /images/blog/maitriser-la-destructuration-en-javascript-et-react/cover.png
---

Bienvenue dans ce tutoriel dans lequel nous explorerons l'une des fonctionnalités clés de JavaScript ES6 : la destructuration (ou destructuring en anglais), et comment l'utiliser efficacement dans votre code.

### Qu'est-ce que la destructuration ?

La destructuration ou l'affectation par décomposition est une expression JavaScript qui permet d'extraire des données d'un tableau ou d'un objet grâce à une syntaxe dont la forme ressemble à la structure du tableau ou de l'objet.

### Déstructuration d’objets

```javascript
const product = {
  name: "Phone", 
  brand: "Samsung",
  color: "Black",
  price: 599.99, 
  stock: 100,
  available: true 
}
```

Cet exemple définit un objet `product` avec différentes propriétés telles que le nom, la marque, la couleur, le prix, le stock disponible et la disponibilité.

Avec l'ancienne méthode, si vous vouliez créer une nouvelle variable pour chaque propriété, vous deviez affecter chaque variable individuellement, avec beaucoup de répétition :

```javascript
// Create variables from the Object properties
const name = product.name
const brand = product.brand
const color = product.color
const price = product.price
const stock = product.available
const available = product.available

console.log(name, brand, color, price, stock, available )

// "Phone",  "Samsung",  "Black",  599.99,  true,  true
```

Avec la déstructuration des objets, tout cela peut être fait en une seule ligne. En entourant chaque variable d’accolades `{}`, JavaScript créera de nouvelles variables à partir de chaque propriété portant le même nom :

```javascript
// Destructure properties into variables
const { name, brand, color, price, stock, available } = product
console.log(name, brand, color, price, stock, available)

// "Phone",  "Samsung",  "Black",  599.99,  100,  true
```

L’affectation par défaut pour la déstructuration des objets crée de nouvelles variables portant le même nom que la propriété de l’objet. Si vous ne souhaitez pas que la nouvelle variable ait le même nom que le nom de la propriété, vous avez également la possibilité de renommer la nouvelle variable en utilisant deux-points (`:`) pour décider d’un nouveau nom, comme on le verra avec la propriété `name` dans ce qui suit :

```javascript
const { name: productName } = product
console.log(productName)
//phone
```

### Déstructuration des tableaux

La destructuration des tableaux en JavaScript permet d'extraire des valeurs d'un tableau et de les stocker dans des variables distinctes de manière concise. Voici un exemple illustrant comment utiliser la destructuration des tableaux :

```javascript
const fruits = ["Pomme", "Banane", "Orange"];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1, fruit2, fruit3)

//"Pomme",  "Banane",  "Orange"
```

Dans cet exemple :

- Nous avons un tableau `fruits` contenant plusieurs éléments.
- En utilisant la destructuration `[fruit1, fruit2, fruit3] = fruits`, nous extrayons les trois premiers éléments du tableau dans les variables `fruit1`, `fruit2` et `fruit3`.

La destructuration des tableaux permet de gagner en temps et permet d'avoir un code plus lisible, le faire manuellement avec l'ancienne méthode peut prendre beaucoup de place dans le code.

```javascript
const fruit1 = fruits[0];
const fruit2 = fruits[1];
const fruit3 = fruits[2];
```

Pour sauter une valeur lors de la destructuration d'un tableau en JavaScript, vous pouvez utiliser des virgules pour représenter les valeurs sautées.

```javascript
const fruits = ["Pomme", "Banane", "Orange"];
const [fruit1, , fruit3] = fruits;
console.log(fruit1, fruit3)

//"Pomme",  "Orange"
```

### Déstructuration imbriquée

La destructuration imbriquée permet de gérer une structure plus complexe, par exemple, ajoutez un tableau contenant les caractéristiques de l'objet `product` et un objet contenant ses dimensions.

```javascript
const product = {
  name: "Phone", 
  brand: "Samsung",
  color: "Black",
  price: 599.99, 
  stock: 100,
  available: true,
  dimensions: {
    height: 150,
    width: 70,
    depth: 7
  },
  characteristics: [
    "Écran tactile", 
    "Appareil photo 12 MP", 
    "Batterie 4000 mAh"
                   
  ],
}
```

Vous pouvez déstructurer ces propriétés imbriquées comme suit :

```javascript
// Destructure nested properties 
const { 
  name, 
  brand, 
  color, 
  price, 
  stock, 
  available, 
  dimensions: {
    height,
    width,
    depth
  },
  characteristics: [
    characteristic1, 
    characteristic2, 
    characteristic3
  ]
  
} = product

console.log(name, brand, color, price, stock, available, height, width,characteristic1)

// "Phone",  "Samsung",  "Black",  599.99,  100,  true,  150,  70,  "Écran tactile"
```

### Destructuration en React

Il y a plusieurs scénarios dans lesquels vous pourriez vouloir utiliser la déstructuration dans React. Mais les scénarios les plus courants sont :

1\. La destructuration pour extraire des propriétés spécifiques passées via les props

```jsx
const MyComponent = ({ prop1, prop2 }) => {
    return (
        <div>
            <p>{prop1}</p>
            <p>{prop2}</p>
        </div>
    );
};
```

2\. Hook **(useState)**

```jsx
const [count, setCount] = React.useState(0);
```

Ci-dessus, nous avons créé une variable constante `count` ainsi qu'une fonction `setCount` dont le but est de mettre à jour la valeur de la variable. Nous avons fixé la valeur du compteur à "0" en utilisant la déstructuration.

### Conclusion

La déstructuration JavaScript est une fonctionnalité incroyablement puissante, particulièrement en un React. Elle rend le code plus propre et plus lisible en réduisant la redondance et la verbosité dans votre composant.
