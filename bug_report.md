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
