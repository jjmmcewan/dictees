# Mes dictées — FLA 7

Lecteur de dictées : l'élève écoute chaque dictée groupe de mots par groupe de mots, avec la ponctuation dite à voix haute, puis affiche le texte pour se corriger.

Page : **https://jjmmcewan.github.io/dictees/**
Lien vers une dictée précise : ajouter `#dictee-1`, `#dictee-2`, etc.

La voix est celle de l'appareil de l'élève (meilleure dans Microsoft Edge ou Chrome).

## Ajouter une dictée

Ouvrir `dictees.js` (sur GitHub : crayon ✏️ « Edit »), suivre les instructions en haut du fichier, puis augmenter `VERSION` dans `sw.js` (ex. `dictees-1` → `dictees-2`) pour que les appareils reçoivent la mise à jour.

## Fichiers

- `index.html` : le lecteur
- `dictees.js` : les textes des dictées
- `sw.js` : cache hors ligne (changer `VERSION` à chaque modification)
- `manifest.json` et `icon-*.png` : icône d'écran d'accueil
