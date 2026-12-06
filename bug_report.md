# Rapport de chasse au bug

## Bug initial

Le script doit calculer la moyenne des durées de plusieurs groupes de tâches. Il contient volontairement une borne incorrecte dans `displaySummaries` :

```js
for (let i = 0; i <= groups.length; i++)
```

Cette boucle tente une itération lorsque `i` vaut `groups.length`. Pour trois groupes, elle cherche donc `groups[3]`, alors que le dernier indice valide est `2`.

## Méthode de reproduction

Exécution :

```powershell
node debugging\bugged.js
```

## Trace et analyse

La boucle produit une `TypeError` après avoir traité les éléments présents :

```text
TypeError: Cannot read properties of undefined (reading 'durations')
    at displaySummaries (C:\Users\jarmo\OneDrive\Documents\WebTest AI\debugging\bugged.js:21:42)
    at Object.<anonymous> (C:\Users\jarmo\OneDrive\Documents\WebTest AI\debugging\bugged.js:26:1)
```

La trace indique que l'exception survient dans `displaySummaries`, lors de l'accès à `group.durations`. La cause est identifiée dans la borne `i <= groups.length` : l'index atteint une position inexistante. J'ai isolé le problème en suivant la valeur de `i` et les appels de fonctions.

## Correction

La boucle passe de `i <= groups.length` à une boucle `for...of`. Cette modification empêche complètement l'accès à un index situé hors limites, car chaque itération ne reçoit que les éléments réellement présents.

Le tableau vide du groupe `Tests` est également traité. `computeAverage` renvoie `null` lorsqu'il ne contient aucune valeur ; `displaySummaries` affiche alors `Aucune donnée` au lieu de produire `NaN`.

## Refactoring

- Les noms `i`, `group` et `average` sont remplacés ou clarifiés selon leur rôle.
- La boucle indexée est remplacée par `for...of`, plus sûre pour parcourir des tableaux.
- Le cas des données absentes est isolé dans `computeAverage`.
- Le formatage du résultat est centralisé dans `displaySummaries`.

## Vérification

Commande :

```powershell
node debugging\bugged.js
```

Résultat :

```text
Frontend -> Moyenne : 23.3 min
Backend API -> Moyenne : 31.7 min
Tests -> Moyenne : Aucune donnée
```

Le script se termine avec le code `0` et aucun accès hors limites.

## Apport de l'intelligence artificielle

L'IA a aidé à analyser la trace, à identifier l'erreur de borne liée aux indices, à distinguer le bug principal du cas `NaN` et à proposer une boucle `for...of` plus robuste. La trace du terminal et les modifications ont ensuite été vérifiées localement.

## Ajout du linter

ESLint 8.57.1 est installé localement dans le projet. Le manifeste [package.json](./package.json) fournit les commandes :

```powershell
npm run lint
npm run lint:fix
```

La configuration [.eslintrc.json](./.eslintrc.json) active :

- `root: true` pour faire de ce fichier la racine de la configuration ;
- l'environnement navigateur pour analyser les scripts front-end ;
- l'environnement Node uniquement pour les scripts du dossier `debugging` ;
- les fonctionnalités ECMAScript 2021 ;
- `eslint:recommended`, qui détecte notamment les variables inutilisées, les globals inconnus, les affectations suspectes et les constructions JavaScript potentiellement incorrectes.

Les règles `no-undef` et `no-unused-vars`, incluses dans `eslint:recommended`, sont les plus utiles ici : elles empêchent les noms inconnus et les variables mortes dans le code JavaScript.
