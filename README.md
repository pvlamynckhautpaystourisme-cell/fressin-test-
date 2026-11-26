# 🏰 Le Château de Fressin — L'aventure des petits chevaliers

Application web ludo-éducative destinée aux enfants (6–12 ans) pour découvrir les **vestiges du château de Fressin** (9 rue de Lombardie, 62140 Fressin, Pas-de-Calais), forteresse du XVᵉ siècle des Sires de Créquy dans la vallée de la Planquette.

## Fonctionnalités

- 🗺️ **Explore le château** — plan interactif en SVG : donjon, huit tours rondes, courtines, douves, barbacane, cour d'honneur, jardins médiévaux et souterrains.
- 🎯 **Quiz du petit chevalier** — 8 questions historiques avec diplôme final (Écuyer → Chevalier de Fressin → Grand Maître du donjon).
- 📖 **Les mots du château** — lexique illustré de 8 mots (donjon, courtine, pont-levis, herse, douves, barbacane, Toison d'or, archéologue).
- 📜 **L'histoire en images** — frise chronologique de 1440 à aujourd'hui (Jean V de Créquy, destruction de 1658, fouilles de 1923-24, classement de 1996).
- ⭐ Récompenses : étoiles, confettis, progression sauvegardée localement (localStorage).
- 🦉 Guide : Dame Brunehilde la chouette, clin d'œil au spectacle des *Nuits enchantées* du site.

## Lancer l'application

Aucun build, aucune dépendance : ouvrez simplement `index.html` dans un navigateur, ou servez le dossier :

```bash
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

## Contenu historique

Facts vérifiés via Wikipédia, le site de la commune de Fressin et l'Office de tourisme du Haut Pays d'Opale :

- Construit vers 1440 par Jean V de Créquy, conseiller et chambellan de Philippe le Bon, duc de Bourgogne, un des premiers chevaliers de l'ordre de la Toison d'or.
- Forteresse adaptée à l'artillerie : huit tours cylindriques dont un donjon, courtines, bastions, barbacane, douves, cour rectangulaire.
- Abandonnée par les Créquy après 1515, détruite en 1658 sur ordre de Balthazar de Fargues, puis utilisée comme carrière de pierre.
- Fouilles de 1923-1924 par le sénateur Jules Elby ; inscription monument historique par arrêté du 8 août 1996.
- Ouvert à la visite : jardins médiévaux, souterrains, visites costumées, spectacle des *Nuits enchantées*.

## Structure

```
fressin-app/
├── index.html   # structure et plan SVG interactif
├── styles.css   # style ludique (médiéval-kids, responsive)
└── app.js       # données (spots, quiz, lexique, frise) + logique
```

## Notes

- Aucune donnée personnelle collectée : la progression reste dans le navigateur de l'enfant.
- Idéal en classe ou en famille avant/après une visite du site.
