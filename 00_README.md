# CHANEL Digital Mode 2027 | Kit de production Vibe Coding

Objectif : créer une **présentation web scénarisée de 8 slides** pour une discussion de cadrage le mercredi 2 décembre 2026, avec Claude Opus dans VS Code, puis une restitution sur un environnement autorisé.

## Ordre de lecture
1. `01_BRIEF_STRATEGIQUE.md` : intention, audience, contraintes, message central.
2. `02_STORYBOARD_8_SLIDES.md` : contenus prêts à implémenter, narration et interactions.
3. `03_REFERENCES_SLIDES_INTERNES.md` : extraits de slides de deux propositions internes, avec numéros exacts et liens sources. **Ne pas publier.**
4. `04_DIRECTION_ARTISTIQUE_ET_TECHNIQUE.md` : UX, composants, architecture, qualité.
5. `05_PROMPTS_CLAUDE_VSCODE.md` : prompts successifs à copier-coller.
6. `06_CHECKLIST_AVANT_PUBLICATION.md` : vérifications métier, confidentialité, déploiement.
7. `07_MAPPING_SOURCES.md` : traçabilité de chaque slide.

## Séparation impérative
- Ce kit est un **dossier de travail interne** et contient des références Onepoint / CHANEL.
- Ne jamais copier `03_REFERENCES_SLIDES_INTERNES.md`, les PPTX sources, ni les mails clients dans le dossier `public/`, le dépôt Git public ou le build Vercel.
- Créer une version de démonstration **expurgée et approuvée** avant tout déploiement sur Vercel. Pour des contenus C2, vérifier explicitement l'autorisation de l'hébergement, du partage et de l'utilisation de Claude dans l'environnement retenu.
- Les exemples métiers sont hypothétiques, pas des constats sur les processus réels de CHANEL. Aucun chiffre de ROI inventé.

## Mise en route
Ouvrir un nouveau dossier VS Code. Copier les 7 fichiers Markdown à la racine du projet, puis envoyer le prompt 1 de `05_PROMPTS_CLAUDE_VSCODE.md` à Claude. Ajouter les deux PPTX originaux **localement et seulement si autorisés** dans `references-local/` (gitignored) pour analyser les visuels.

## Démarrage automatique dans l'IDE
La présence des fichiers dans le dossier **ne garantit pas** que Claude les lise et lance le travail automatiquement. Ouvrir le projet puis envoyer au minimum ce message : **« Lis `00_README.md` et exécute le PROMPT 1 de `05_PROMPTS_CLAUDE_VSCODE.md`, puis avance étape par étape. Respecte le design noir et blanc strict. »**
