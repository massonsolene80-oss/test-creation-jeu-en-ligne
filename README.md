# MY LITTLE PARTY 🎀

Un petit jeu cosy de simulation : choisis ton animal, explore les boutiques du village, prépare l'anniversaire fraise et rose de Lila et compose la scène de fête.

## Jouer

Ouvre `index.html` dans un navigateur moderne, ou lance un serveur statique à la racine du projet :

```sh
python3 -m http.server 8000
```

Puis visite <http://localhost:8000>. Le jeu n'a pas de dépendance à installer. La progression, les achats et le personnage sont sauvegardés automatiquement dans le stockage local du navigateur.

## Publier sur GitHub Pages

Le dépôt contient un workflow GitHub Actions (`.github/workflows/pages.yml`) qui publie le jeu à chaque mise à jour de `main`. Dans GitHub, ouvre **Settings → Pages**, choisis **GitHub Actions** comme source si GitHub le demande, puis attends la fin de l'action **Deploy to GitHub Pages**. Le jeu sera publié à l'adresse :

<https://massonsolene80-oss.github.io/test-creation-jeu-en-ligne/>

## Jouer

- Crée ton personnage parmi dix animaux et donne-lui un prénom.
- Accepte la mission de Lila et explore les cinq boutiques.
- Achète avec tes 150 pièces, consulte ton inventaire et suis les cinq missions.
- Quand tout est prêt, installe les objets dans la scène d'anniversaire et termine la fête.
- Utilise ↻ pour recommencer. La confirmation protège contre l'effacement accidentel de ta partie.
- La mélodie d'ambiance démarre au début de l'aventure ; le bouton ♫ permet de la couper ou de la réactiver.

Tout le jeu est en HTML, CSS et JavaScript natifs, sans dépendance externe, et fonctionne sur ordinateur, tablette et mobile. Le décor de la salle de fête est fourni dans `party-background.png`.
