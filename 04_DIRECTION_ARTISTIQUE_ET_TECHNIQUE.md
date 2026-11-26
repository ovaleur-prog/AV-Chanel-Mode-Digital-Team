# Direction artistique et spécifications techniques

## Direction artistique : NOIR & BLANC CHANEL
Inspiration demandée : univers graphique CHANEL, noir et blanc strict. Les supports Onepoint pour CHANEL consultés utilisent parfois un bleu de proposition Onepoint ; **ne pas reprendre cet accent**. Il ne s'agit pas d'une charte officielle validée, mais d'une direction créative monochrome.

- Palette stricte : noir `#000000`, blanc `#FFFFFF`, gris foncé `#262626`, gris moyen `#777777`, gris très clair `#F2F2F2`. Aucun or, beige, champagne, bleu ou autre accent coloré.
- Fond dominant blanc, typographie noire ; slides de respiration ou couverture en noir avec texte blanc.
- Titres éditoriaux en capitales espacées, sans-serif élégante, composition très structurée, marges généreuses.
- Fins filets noirs, contours fins, cartes monochromes, repères numériques `01 / 08`, séparateurs géométriques.
- Animations sobres : révélation par fondu ou déplacement léger, aucune couleur d'état autre que les nuances de gris.
- Diagrammes, matrices, tags et états interactifs en noir/blanc/gris avec motifs, bordures ou labels pour distinguer les catégories.
- Éviter les visuels mode clichés, les logos non autorisés et toute imitation de charte officielle. Priorité absolue à la lisibilité projetée.

## UX
- Présentation 16:9 responsive, écran principal sans défilement vertical en 1440x900 et 1280x720.
- Navigation flèches gauche/droite, espace, boutons précédent/suivant, indicateur 01/08, barre de progression, raccourci plein écran si possible.
- Transitions 250-450 ms, `prefers-reduced-motion` respecté.
- Sur mobile : mise en page adaptée, scroll possible et navigation toujours accessible.
- Slide 3 : filtres métier ; slide 4 : bascule avant/cible ; slide 6 : carte interactive accessible au clavier.
- Aucun chiffre inventé. Les données de démonstration doivent être étiquetées « illustratif ».
- Notes présentateur dans un fichier séparé ou mode présentateur local, jamais de notes internes dans la version publiée.

## Stack recommandée
Vite + React + TypeScript + Tailwind CSS, Framer Motion si nécessaire, Lucide pour icônes. Pas de backend ni base de données. Un tableau typé `slides` dans `src/content/slides.ts`, composants `SlideShell`, `SlideNavigation`, `ProcessFlow`, `OpportunityCards`, `PriorityMatrix`, `ReferenceCards`. Pas de dépendance à un service externe pour le rendu.

## Critères qualité
Lisibilité projetée (titres 36-56px, texte essentiel >= 20px desktop), contraste AA, focus visible, composants responsives, pas de débordement, fonctionnement sans connexion, navigation clavier, build de production, aucune donnée confidentielle embarquée dans JS, assets ou sourcemaps.

## Sécurité / déploiement
Le mail source est C2 - Restreint. Ne pas publier d'informations internes ou client sur une URL Vercel ouverte. Déployer uniquement une version approuvée et expurgée, sur un hébergement autorisé par les politiques applicables. La protection par mot de passe seule ne remplace pas l'autorisation de traitement et d'hébergement.
