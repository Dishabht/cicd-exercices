## Exercices

- **Exercice 1** : `.github/workflows/exercice1.yml`
  CI déclenchée à chaque push : checkout, Node.js, cache npm, installation, tests, résumé.

- **Exercice 2** : `.github/workflows/exercice2.yml`
  Workflow manuel : build, vérification de `dist/`, artefact `build`, résumé.

- **Exercice 3** : `.github/workflows/exercice3.yml`
  Workflow manuel avec choix de l'environnement (staging / production) :
  build unique → matrice de tests (Node 20/22 × Ubuntu/Windows) → déploiement simulé.
  `production` nécessite une approbation configurée dans GitHub.

## Projet

- `src/calcul.js` : code de l'application
- `test/` : tests (`npm test`)
- `build.js` : build qui produit `dist/` (`npm run build`)