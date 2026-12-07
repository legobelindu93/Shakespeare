# Journal de création de Shakespeare

## 7 décembre 2026

- Recherché le fonctionnement du Projet Voltaire dans ses présentations officielles. L’apprenant sélectionne la faute dans une phrase et retrouve les règles difficiles dans de nouvelles phrases. [Présentation de l’application](https://www.projet-voltaire.fr/telechargement-application-projet-voltaire/)
- Retenu le principe d’un parcours qui évolue selon les réponses. [Présentation du parcours personnalisé](https://www.projet-voltaire.fr/formation-ecrits-professionnels/)
- Choisi une application Web autonome pour francophones, avec des phrases originales en anglais et des corrections en français.
- Tenté d’inspecter l’environnement local. Le lanceur de commandes Windows a échoué au démarrage. Utilisé l’outil d’édition de fichiers pour créer le projet.

- Créé index.html et rédigé 18 exercices répartis entre le présent simple, since/for, les articles, les modaux, les indénombrables et le prétérit.
- Ajouté les mots sélectionnables, le bouton pour les phrases correctes et la correction immédiate en français.
- Programmé la sélection de la règle la moins maîtrisée en alternant les thèmes, la rotation des exemples, le suivi des séries de trois réussites et la sauvegarde locale.
- Conçu une interface responsive avec commandes utilisables au clavier et annonce des corrections aux lecteurs d’écran.
- Simulé 18 réponses justes puis une erreur en JavaScript. Le compteur a atteint six règles acquises, puis la règle manquée est revenue à zéro. Vérifié que chaque mot fautif figure une seule fois dans sa phrase.
- Consulté les guides locaux, contrôlé la présence des deux fichiers et relu leur contenu sur disque. Le test simulé couvre la logique pédagogique. Le rendu visuel en navigateur reste à vérifier.

## Lancement

Ouvrir index.html dans un navigateur. Les exercices fonctionnent hors ligne. La progression est enregistrée dans le navigateur lorsque le stockage local est disponible.

## Refonte du parcours

- Analysé le positionnement, les niveaux de difficulté et le travail individualisé décrits dans la [formation officielle](https://www.projet-voltaire.fr/formations/orthographe-expression-ecrite-cpf/), ainsi que le geste de sélection décrit dans la [présentation de l’application](https://www.projet-voltaire.fr/telechargement-application-projet-voltaire/).
- Adapté le système à l’anglais. Douze questions initiales donnent lieu à un bilan différé. Une réussite initiale donne deux points sur trois, une erreur place la règle en révision immédiate. Le module conseillé est celui qui cumule le moins de points. Les séances de huit phrases alternent les règles en privilégiant les plus fragiles. Les rappels reviennent après un jour pour une réussite partielle et sept jours pour une règle acquise.
- Créé les vues parcours, séance, bilan, carnet et activité. Séparé interface, logique et contenu dans des fichiers utilisables hors ligne. Porté le contenu à 60 phrases originales sur 12 règles et trois modules.
- Ajouté la sauvegarde après chaque réponse, la reprise des séances et la récupération des compteurs du premier prototype.
- Utilisé un profil temporaire Edge pour vérifier le diagnostic (11/12), la reprise après rechargement, la révision ciblée (2/2), le module (8/8) et la présence de trois séances dans l’historique.
- Vérifié l’absence de débordement horizontal à 375 px sur le parcours, le carnet et l’activité. Affiné la recommandation par module. Contrôlé la syntaxe des scripts et l’unicité de chaque mot fautif dans les exercices.

## Bibliothèque grammaticale et application de bureau

- Consulté la classification de [LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference), les références sur les temps, les conditionnelles et l’inversion, ainsi que [Cambridge sur le discours rapporté](https://dictionary.cambridge.org/grammar/british-grammar/reporting-clauses). Les références de lecture figurent à la fin de chaque chapitre.
- Rédigé 119 entrées de grammaire standard avec explication française, exemple anglais et exercice à choix. Réparti ces entrées en neuf chapitres Markdown accessibles depuis GRAMMAIRE.md. Une première écriture groupée dépassait la limite de longueur de commande Windows. Les chapitres ont ensuite été enregistrés individuellement.
- Appliqué les compétences frontend-design et impeccable au parcours de lecture et à la navigation. Créé une bibliothèque interrogeable, les filtres par chapitre, favoris et erreurs, les fiches téléchargeables, les séries de huit questions maximum et la sauvegarde des réponses et de la série en cours.
- Intégré la bibliothèque à l’accueil et au bilan d’activité et ajouté un lanceur Windows. Double-cliquer sur « Lancer Shakespeare.vbs » ouvre une fenêtre dédiée dans Edge ou le navigateur par défaut si Edge est absent du chemin Windows habituel. Le lancement direct par index.html reste disponible.
- Exécuté Edge en mode application avec un profil de test. Vérifié le nombre de fiches, leur concordance avec les Markdown, la recherche sans résultat, les favoris, la correction après erreur, la reprise après rechargement, le retrait d’une erreur après réussite et le lancement du diagnostic existant. Vérifié l’absence de débordement horizontal sur cinq vues à 375 px.
- La progression est locale au navigateur et au profil utilisé. Les 119 mini-exercices du référentiel s’ajoutent aux 60 phrases du parcours adaptatif.

## Repérage précis

- Ajouté une sélection en deux clics dans les exercices de repérage. Le premier ouvre le mot agrandi. Le second désigne une lettre, un emplacement vide ou le mot entier. La note dépend de la zone sélectionnée.
- Ajouté un surlignage du fragment et une explication de la modification en entraînement. Conservé le bilan différé du positionnement et la compatibilité des séances sauvegardées.
- Vérifié neuf cas dans Edge, dont le s manquant, le s superflu, la ponctuation finale, l’apostrophe, le remplacement lexical, une phrase correcte et deux sélections erronées.

## Visée directe dans la phrase

- Comparé la capture fournie avec les captures publiques du Projet Voltaire, puis remplacé la sélection à deux clics par un cercle de 18 pixels qui suit le pointeur et reste sur la position validée. La sélection détaillée reste accessible au clavier.
- Calculé la zone de correction avec la position réelle des caractères dans le navigateur. Vérifié dans Edge six clics couvrant une insertion en fin de mot, une terminaison superflue, une insertion avant ponctuation, un remplacement lexical et deux erreurs de visée.

## Ateliers et affichage de la sélection

- Consulté la [présentation officielle de la formation Expression](https://www.inscription.projet-voltaire.fr/formations/expert-orthographe-expression-ecrite-cpf/) et le [test d’orientation du Projet Voltaire](https://www.projet-voltaire.fr/test-adultes-etudiants/). Retenu le travail du vocabulaire en contexte, de la syntaxe et de la ponctuation. Créé les consignes et les questions en anglais pour Shakespeare.
- Retiré le suivi du pointeur avant réponse. Le cercle est placé sur les coordonnées du clic validé et conservé pendant la correction.
- Ajouté 72 exercices dans le menu Exercices : 20 phrases à assembler, 18 quiz de vocabulaire, 16 questions de ponctuation et 18 formes à écrire. Les séries tirent six exercices distincts, permettent la reprise et inscrivent leur résultat dans Activité.
- Testé dans Edge quatre séries complètes, le retrait et la remise en place d’un mot, la saisie de formes, les scores et l’historique. Vérifié le cercle invisible au survol puis visible à la position cliquée.

## Progression, nouveaux ateliers et PWA locale

- Regroupé les sauvegardes dans un profil JSON version 3 avec migration des formats antérieurs, export, import contrôlé et réinitialisation confirmée. Seules les données de Shakespeare sont concernées.
- Ajouté les boîtes de révision à 1, 3, 7, 14 et 30 jours, le recul après erreur, les séances visant 5, 10 ou 20 minutes, les révisions dues uniquement et un score de maîtrise du parcours sur 100.
- Rédigé 476 phrases supplémentaires pour les 119 fiches et les neuf chapitres Markdown. Ajouté 56 questions en traduction, dictée, écoute, lecture, phonétique, faux amis, verbes à particule, collocations et verbes irréguliers. Total contrôlé : 783 exercices. Ajouté la difficulté pédagogique A1 à C1, les explications et les liens de correction.
- Créé un examen blanc de 50 questions distinctes avec correction différée et diagnostic consultable dans Activité. Ajouté les objectifs, séries de jours, temps moyens, erreurs fréquentes, graphique sur 30 jours et paliers.
- Ajouté Réglages, À propos, voix anglaises, thème sombre, tailles de texte, navigation clavier et rappels facultatifs lorsque l’application est ouverte. Les exercices audio utilisent la synthèse vocale de l’appareil.
- Séparé les banques de données et la logique, ajouté manifeste, icônes et service worker. Sous Windows, « Lancer la PWA.cmd » ouvre l’origine locale stable http://localhost:8765/index.html avec Python 3. Pour transférer les données de la version fichier vers la PWA, exporter dans les Réglages de la première puis importer dans ceux de la seconde.
- Exécuté « node validate.cjs » : inventaire, doublons, champs, liens, formes cibles, variantes, intervalles, score et normalisation. Testé dans Edge avec un profil isolé la migration, l’examen complet, les neuf ateliers spécialisés, les révisions seules, le thème sombre, la rotation des phrases, la restauration d’un profil et le rechargement hors ligne. Contrôlé quatre écrans à 375 px. La qualité sonore d’une voix et l’installation sur un téléphone physique restent à vérifier sur l’appareil cible.
- Documentation technique consultée : [synthèse vocale locale](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService) et [conditions d’installation d’une PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).
