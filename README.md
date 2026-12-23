# 100% Bibiche — V2.0
Application PWA autonome, conçue pour être déposée à la racine du dépôt GitHub Pages existant Money-dr0p.

## Installation / mise à jour
1. Conserver une copie du dépôt actuel si souhaité. Décompresser le ZIP.
2. Ouvrir https://github.com/Brokinterimaire/Money-dr0p et se placer sur la branche publiée par GitHub Pages (habituellement main).
3. Add file → Upload files. Déposer **les fichiers contenus dans le ZIP**, pas le ZIP lui-même ni un dossier parent. Accepter le remplacement des fichiers portant le même nom. Commit changes.
4. Attendre la fin du déploiement GitHub Pages. Ouvrir l'application installée, puis Réglages → Rechercher une mise à jour. Si une mise à jour est prête, utiliser Installer dans l'accueil ou les réglages.
5. Le lien d'invitation reste https://brokinterimaire.github.io/Money-dr0p/ ; le jeu direct reste game.html.

L'identifiant, le start_url, le scope, les icônes et le nom de lancement « Surprise » de la PWA d'origine sont conservés pour ne pas gâcher l'invitation et limiter le risque de réinstallation. Le jeu s'appelle « 100% Bibiche » dans l'interface et le titre de la page. Le nom de l'icône peut rester Surprise. Ne pas désinstaller l'ancienne application ni effacer les données du site si l'on souhaite préserver l'historique.

## Contenu
- 76 énigmes classiques réparties sur les 15 paliers (5 par palier, 6 au dernier) : 5 parties complètes sans répétition par palier avant épuisement.
- 40 énigmes Bibiche : 5 parties complètes de 8 avant épuisement de sa banque.
- 5 énigmes L'impossible sauvegardables, 4 dossiers Enquête, duel local 5 questions par personne, et défi quotidien déterministe à date locale égale (même version).
- Le duel sélectionne son pool en tenant compte du taux de réussite du profil. La difficulté du mode classique demeure croissante et fixe ; les pourcentages sont des estimations de conception, non des mesures psychométriques.
- Audio synthétisé par Web Audio API, original et facultatif. Le son démarre après un geste utilisateur, comme l'exigent souvent les navigateurs.
- Les réponses sont comparées à des formulations complètes prévues après normalisation et correction limitée de fautes. Les codes, réponses oui/non et certains autres formats demandent une correspondance exacte. Aucun modèle d'IA ni API payante : les signalements sont conservés localement et exportables en JSON.
- Toutes les données restent sur le même appareil et le même navigateur/origine. Les anciens records et réglages audio de base sont conservés dans le stockage existant ; les anciens records reconnus sont également inclus dans l'export du profil. Ils ne sont pas assimilés aux nouvelles statistiques.
- La progression est enregistrée pour les parties terminées et pour les énigmes L'impossible en cours. Les enquêtes terminées peuvent être relues sans nouveau gain d'XP. Un duel attribue la progression personnelle à Bibiche, tout en comparant les deux joueurs. Les tentatives d'impossible non résolues ne sont pas comptées comme parties terminées.
- Pas de classement en ligne, pas de compte, ni synchronisation entre appareils ; un serveur pourrait être ajouté ultérieurement. Rotation par mode/palier ; certaines énigmes peuvent être communes entre modes. Le défi quotidien boucle sur sa banque finie. Pas de mesure du QI.

## Fichiers
- index.html : invitation d'origine, avec accès navigateur facultatif.
- game.html : point d'entrée de jeu ; style.css : nouvelle interface.
- engine.js : logique pure (validation, rotation, dates, profil, scoring, chrono).
- puzzles.js : banque d'énigmes et solutions ; app.js : interface, boucles de jeu, audio, gestion des mises à jour.
- sw.js : précache de l'ensemble, version de cache dédiée, activation après accord, nettoyage ciblé des caches Money Drop.
- manifest.webmanifest, icon-192.png, icon-512.png : identité technique conservée.
- release.json : numéro de version vérifiable indépendamment du cache.

## Vérifications
Exécution Node.js : syntaxe de tous les scripts, assertions de données et de réponse, normalisation, faute simple, rejet de réponses contradictoires, rotation, date du défi, persistance, chronomètre, comparaison de duel. Permutations et tables de vérité sur plusieurs énigmes à contraintes ; parcours de grille. Simulation JavaScript des six modes avec DOM minimal et simulation du service worker (précache, activation et recherche de version). Le navigateur Chromium local n'a pas démarré (binaire absent), le navigateur distant n'a pas pu atteindre le serveur local. Les tests de rendu natif Safari/iOS, audio réel et migration/cache réel sur GitHub Pages restent donc à effectuer. Aucune publication n'a été effectuée dans le dépôt.
