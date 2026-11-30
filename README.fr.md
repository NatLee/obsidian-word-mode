# Word Mode

[English](README.md) | [繁體中文](README.zh-TW.md) | [台文](README.nan-TW.md) | [粵語](README.yue-HK.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Tiếng Việt](README.vi.md) | **Français** | [Deutsch](README.de.md) | [Español](README.es.md) | [العربية](README.ar.md) | [עברית](README.he.md)

Modifiez vos notes [Obsidian](https://obsidian.md) comme dans Word : un ruban, des tableaux, des équations et des diagrammes, sans aucune syntaxe Markdown à retenir. Chaque note reste enregistrée sous forme de fichier Markdown brut.

> Cette version française n'a pas été relue par des locuteurs natifs. Si une formulation vous semble maladroite, signalez-la dans une Issue.

![En mode Word, les raccourcis Markdown deviennent de la mise en forme pendant la saisie : un titre, du texte en gras, une liste de tâches et un lien vers une autre note. Le bouton de l'en-tête affiche ensuite la note telle qu'elle est enregistrée en Markdown.](docs/images/typing.en.webp)

## Pourquoi Word Mode

- **Rien à mémoriser.** Mettez en forme avec les boutons de la barre d'outils et les raccourcis habituels des traitements de texte, comme `Ctrl+B` pour le gras et `Ctrl+K` pour un lien.
- **Vos fichiers restent en Markdown.** Quand vous modifiez une note, seuls les blocs modifiés sont réécrits. Tout le reste est conservé exactement tel quel, caractère pour caractère : la synchronisation et l'historique des versions ne voient que ce que vous avez modifié.
- **Basculez à tout moment.** Appuyez sur `Ctrl+E` (`Cmd+E` sur macOS), ou sélectionnez le bouton dans l'en-tête de la note, pour passer du mode Word à l'éditeur d'Obsidian et inversement.
- **Conçu pour Obsidian.** Liens, étiquettes, propriétés, encadrés (callouts), intégrations, notes de bas de page, maths, diagrammes Mermaid et requêtes Dataview fonctionnent tous en mode Word.

![Quand vous modifiez un paragraphe, seul ce bloc est réécrit dans le fichier enregistré (illustration)](docs/images/saving.fr.svg)

## Fonctionnalités

### Mise en forme pendant la saisie

C'est ce que montre l'animation du haut. Commencez un paragraphe par `# `, `- `, `1. `, `> ` ou `[ ] `, ou terminez `**gras**`, `*italique*` ou `[[note]]`, et le texte se transforme en mise en forme. Une seule annulation retire la mise en forme et garde ce que vous avez tapé. Tapez `[[` pour choisir une note ou un titre, ou `#` pour choisir une étiquette.

Comme dans Word, Entrée crée un nouveau paragraphe (une ligne vide entre les deux dans le fichier) et Maj+Entrée un saut de ligne à l'intérieur. Un réglage (désactivé par défaut) les inverse ; il explique le piège : le Markdown standard, GitHub et l'option « Sauts de ligne stricts » d'Obsidian réunissent ces lignes en une seule.

### Ruban

![Sélection d'un texte, mise en gras, choix d'une couleur de police et d'un surlignage, puis tour des onglets Insérer, Révision et Affichage](docs/images/ribbon.en.webp)

- **Onglets Accueil, Insérer, Révision et Affichage**, organisés comme dans un traitement de texte.
- **Couleur de police et surlignage** : couleurs standard avec leurs nuances, couleurs récentes, ou n'importe quelle couleur choisie ou saisie en code hexadécimal. Le surlignage accepte n'importe quelle couleur et opacité.
- **À votre goût** : affichez les onglets en texte, en icônes ou les deux, regroupez-les dans un seul bouton de menu et renommez-les. Renommez, réordonnez, masquez ou déplacez les groupes de boutons vers un autre onglet.

<details>
<summary>Plus sur la barre d’outils</summary>

- **La même barre d'outils en mode Markdown et lecture**, avec la même disposition, pour que rien ne saute quand vous changez de mode. Vous pouvez l'afficher dans les deux, dans un seul ou dans aucun.
- **Info-bulles détaillées** : survoler un bouton l'explique avec une courte animation, y compris pour les boutons de vue et ceux de la barre d'état. Elles sont activées par défaut ; vous pouvez les désactiver dans les paramètres ou dans la liste des raccourcis.

</details>

### Sur téléphone et tablette

![Un appui long sur la barre au-dessus du clavier la transforme en pavé tactile : en glissant, le curseur bouge avec une loupe, garde la colonne dans un tableau, s’arrête sur une équation et un message apparaît à la fin du document](docs/images/trackpad.en.webp)

- **Déplacer le curseur en faisant glisser** : sur téléphone, clavier ouvert, la rangée au-dessus du clavier sert de pavé tactile. Appuyez un instant n'importe où jusqu'à ce que les boutons pâlissent, puis glissez à gauche ou à droite pour déplacer le curseur d'une position à la fois, ou en haut et en bas pour changer de ligne. Le bouton du menu des onglets, au début, fonctionne tout de suite sans appui prolongé. Pendant le glissement, un aperçu agrandi au-dessus du curseur montre exactement où il se trouve. Les appuis sur les boutons et le défilement de la rangée restent inchangés. Dans les réglages, vous pouvez ajuster la durée d’appui et la vitesse, choisir le style de la loupe (capsule ou carte), son grossissement et sa largeur, ou la désactiver. À côté de la loupe, une petite étiquette indique où se trouve le curseur : le type de bloc (texte, titre, liste, ligne et colonne du tableau) et le numéro du caractère ; elle peut être désactivée. Vers le haut et le bas, le curseur garde la même colonne (y compris dans les tableaux), s’arrête sur les équations, diagrammes et lignes horizontales rencontrés en les nommant, et, au début ou à la fin du document, un message s’affiche devant la position habituelle. Un mouvement lent avance d’un pas à la fois et un geste rapide va loin, comme le pavé tactile d’un portable. Pour un ou deux pas, ouvrez les « Touches de contrôle » (à gauche du bouton qui masque le clavier, visible seulement quand le clavier est ouvert) : flèches, Début, Fin, Tab, Échap, Ctrl et Maj. Touchez une flèche pour avancer d’un pas ou maintenez-la pour continuer ; Maj sélectionne, et Ctrl plus une lettre tapée au clavier lance le raccourci. En édition Markdown, le pavé tactile et les touches de contrôle fonctionnent aussi, y compris sur la barre d’outils d’Obsidian au-dessus du clavier. L’édition Markdown n’a pas de loupe : pendant que vous faites glisser, une indication au-dessus de la barre d’outils montre la ligne et le caractère où se trouve le curseur, ainsi que le texte qui l’entoure.
- **Plus de place pour écrire sur téléphone** : quand le clavier à l'écran est ouvert, la barre d'outils se réduit à une ligne juste au-dessus. Les onglets passent dans un bouton de menu réduit à une icône, et les boutons n'affichent que leur icône ; tout revient quand le clavier se ferme. Vous pouvez désactiver cette option dans les réglages.
- **Gestes sur téléphone** : balayez vers le haut sur Annuler pour rétablir, et sur Rétablir pour annuler (les deux boutons de retrait fonctionnent de la même façon ; un petit point signale ces boutons). Touchez avec deux doigts pour sélectionner tout le paragraphe. Toucher une cellule de tableau y place le curseur tout de suite, sans que le menu système Couper / Copier / Coller ne gêne. Le sélecteur de symboles propose aussi des paires de parenthèses et de guillemets qui entourent le texte sélectionné. Toucher l’espace entre deux tableaux y insère un paragraphe vide.
- **Insérer avec une barre oblique** (désactivé par défaut ; à activer dans les paramètres) : tapez `/` au début d'un paragraphe vide pour choisir un titre, une liste, un tableau, un bloc de code, un encadré, une équation, un diagramme, une image ou un lien, et continuez à taper pour filtrer. Sur téléphone, c'est plus rapide que de faire défiler la barre d'outils. Passer du mode Word à Markdown ou au mode lecture conserve votre position dans la note ; en mode lecture sur téléphone, la barre d'outils se réduit à une ligne avec les seuls boutons utilisables ; et les tableaux ont des boutons **Cellule précédente** et **Cellule suivante**, le clavier à l'écran n'ayant pas de touche Tab. Sur téléphone, les boutons des tableaux, des équations, des diagrammes et des blocs de code sont plus grands et plus espacés, et la suppression est en rouge, à l'écart.

<details>
<summary>Plus pour téléphone et tablette</summary>

- **Tiroirs en bas de l'écran sur téléphone** : les panneaux déroulants de la barre d'outils (onglets, styles, plan, couleurs, symboles, insertion de tableau) glissent depuis le bas de l'écran, comme les menus d'Obsidian sur mobile, et se placent au-dessus du clavier quand il est ouvert.
- **Masquer le clavier** : quand le clavier à l'écran est ouvert, un bouton au bout de la barre d'outils (et à côté d'Annuler dans les éditeurs d'équations et de diagrammes) le referme.
- **Plus fluide sur téléphone** : la barre d'outils glisse avec le clavier au lieu de sauter ; un balayage vers le bas sur la barre d'outils referme le clavier ; les tiroirs ont un titre, cochent le choix actuel et se ferment en les tirant vers le bas ; la barre de recherche garde Fermer tout à droite ; les boutons des tableaux, diagrammes et blocs de code ne recouvrent plus le contenu ; la barre d'outils reste en bas aussi en mode Markdown et en lecture ; et un balayage le long de la barre d'outils ne fait plus sortir les panneaux latéraux d'Obsidian.
- **Recherche et éditeurs sur téléphone** : la barre de recherche tient sur une ligne ; respecter la casse, mot entier, expression régulière et remplacer passent dans un bouton « Options », la barre d'outils s'efface pendant la saisie dans le champ de recherche et le résultat défile jusqu'à être visible. Le curseur et la sélection ne collent plus au bord de la barre d'outils ; dans l'éditeur de diagrammes, l'aperçu ne cache plus le champ en cours de saisie et s'ouvre réduit pour tout montrer ; la grille d'insertion de tableau a des cases plus grandes et indique qu'il faut toucher deux fois ; le menu des onglets coche l'onglet actuel ; et la barre d'outils s'estompe à droite quand d'autres boutons y sont cachés.
- **Le bon clavier pour chaque champ** : formules, code et champs de recherche sont saisis tels quels (sans majuscules ni correction automatiques, y compris quand le curseur est dans un bloc de code ou du code en ligne) ; les champs numériques ouvrent le pavé numérique et les champs de lien le clavier URL ; la touche retour affiche Rechercher ou OK là où c'est son rôle.
- **Éditeurs d'équations et de diagrammes sur téléphone** : un éditeur plein écran, avec Annuler et Insérer en haut et une rangée supplémentaire collée au-dessus du clavier qui réunit les touches et symboles utiles, sans défilement de haut en bas. Pour les équations, la rangée propose case précédente/suivante, retirer la structure et défaire, plus les catégories de symboles et une rangée de symboles ; en mode LaTeX, elle offre des caractères comme `\` `{` `}` `^` `_` qui demandent sinon de changer de clavier. Pour les diagrammes, elle propose champ précédent/suivant dans le formulaire et, dans le code, les touches de curseur, l'indentation et les symboles propres à ce type de diagramme (flèches et crochets de l'organigramme, flèches de message du diagramme de séquence…). Le bouton clavier tout à droite masque ou rappelle le clavier, et l'éditeur reste en place quand le clavier est masqué. Il s'ouvre sans faire apparaître le clavier ; touchez le champ de saisie pour écrire.
- **Pas de barre d'état sur téléphone** : les propriétés du document sont un bouton en haut à droite (à côté du sélecteur de mode) et s'ouvrent dans une fenêtre contextuelle où vous pouvez les modifier directement (changer les valeurs, ajouter, supprimer, changer de type, comme dans le formulaire de propriétés de la note), et « Modifier la source YAML » fait passer la même fenêtre au YAML brut au lieu d'en ouvrir une autre ; quand le clavier est ouvert, la fenêtre se place juste au-dessus, avec sa propre rangée de touches : champ précédent/suivant, ajouter une propriété, et `[[]]`, `#`, `,` et `"` pour les liens et les étiquettes. Le nombre de mots ainsi que la recherche et le remplacement sont dans le menu « ⋯ » en haut à droite ; les boutons en haut à droite sont le mode lecture, l'édition Markdown et les propriétés du document, trois boutons, comme en Markdown (le ruban n'a plus la loupe ni le sélecteur de mode à son extrémité droite). C'est pareil en mode Word et en Markdown ou mode lecture, et l'éditeur gagne une ligne d'espace. Pour retrouver la barre d'état en bas de l'écran, changez « Nombre de mots et propriétés sur téléphone » dans les réglages.
- **Plan sur téléphone** : le bouton Plan fait glisser depuis le bas une liste des titres ; touchez-en un pour y aller, sans onglet supplémentaire qui recouvre la note. C'est pareil en Markdown et en mode lecture.
- **Changer de mode ne fait pas surgir le clavier** : quand vous passez du mode Word à Markdown ou au mode lecture, le curseur ne revient dans la note que si vous étiez déjà en train de taper (clavier ouvert) ; si vous changez seulement la façon de voir la note, le clavier reste fermé.
- **Barre d'outils quand le clavier est masqué** : les boutons qui demandent de taper (gras, listes…) ne font qu'afficher le clavier ; sur téléphone, clavier masqué, la barre est donc une ligne en pilule du même style que la barre de saisie, en icônes seules, avec uniquement ce qui marche sans clavier : annuler et rétablir, insérer une image, une équation, un diagramme, plan, propriétés du document, tout replier / déplier, nombre de mots, nettoyer les symboles, marques de mise en forme, pleine largeur et réglages. Annuler, replier et les marques de mise en forme n'affichent pas le clavier. Le bouton rond à droite affiche le clavier et passe à la barre de saisie. L'édition Markdown fait de même avec ce qui y fonctionne, et le mode lecture garde sa propre ligne dans le même style. Le réglage « Barre d’outils sur téléphone quand le clavier est masqué » permet de masquer entièrement la barre (plan, insertion d'image, d'équation et de diagramme passent dans le menu « ⋯ ») ou d'afficher la barre complète.
- **Taille des boutons de la barre d'outils** : sur téléphone et tablette, la barre d'outils sur une ligne a la même hauteur partout (pendant la saisie, clavier masqué, en édition Markdown et en mode lecture), 44 px par défaut comme la barre qu'Obsidian affiche au-dessus du clavier. Le réglage « Taille des boutons de la barre d’outils » la règle de 36 à 56 ; les boutons et les icônes suivent, et un aperçu à côté du curseur change pendant que vous le faites glisser. La barre qu'Obsidian affiche elle-même au-dessus du clavier en mode Markdown prend le même style : même hauteur, boutons arrondis avec un fond quand on appuie, et toutes les icônes et boutons texte de la même taille.

</details>

### Tableaux

![Choix de la taille d'un tableau dans la grille, saisie avec Tab et tri selon une colonne depuis le menu contextuel](docs/images/table.en.webp)

- Choisissez une taille dans la grille, puis tapez et appuyez sur Tab pour passer à la cellule suivante. Tab dans la dernière cellule ajoute une ligne.
- Faites un clic droit sur une cellule pour ajouter, supprimer ou déplacer des lignes et des colonnes, trier selon une colonne ou définir l'alignement d'une colonne.
- Collez des cellules d'un tableur : elles deviennent un tableau.
- Quand le curseur est dans un tableau, un onglet **Tableau** apparaît dans le ruban. Des poignées sur les bords du tableau sélectionnent une ligne ou une colonne entière et ouvrent son menu, y compris sur téléphone. Appuyer encore sur Entrée sur une ligne vide de la dernière rangée sort vers un nouveau paragraphe sous le tableau (comme deux Entrée dans une liste) ; l’onglet **Tableau** et le menu du tableau peuvent aussi insérer un paragraphe au-dessus ou en dessous. Quand il n’y a nulle part où écrire au-dessus ou en dessous d’un tableau (deux tableaux qui se suivent, par exemple), un bouton « + Paragraphe » apparaît de ce côté tant que le curseur est dans le tableau.
- Sélectionnez des lignes, des colonnes ou le tableau entiers et appuyez sur Backspace pour les supprimer ; Delete efface seulement le contenu. Les boutons à côté du tableau le copient en Markdown ou le suppriment en un clic.
- Transformez quelques lignes séparées par des tabulations, des `|` ou des virgules en tableau, ou un tableau en texte. Ctrl+Entrée sort du tableau et commence un paragraphe en dessous. Un tableau copié se colle dans un tableur en colonnes.

### Équations

![Construction au clavier de la formule du second degré : \frac, \pm et \sqrt suivis d'une espace deviennent une fraction, un signe plus-moins et une racine](docs/images/equation.en.webp)

- Fractions, racines, exposants, parenthèses et matrices sont des cases dans lesquelles vous tapez. Choisissez une structure dans la palette, ou tapez `\frac`, `\sqrt` ou `\alpha` suivi d'une espace.
- Tab, Enter et les flèches permettent de passer d'une case à l'autre. Backspace dans une case vide retire la structure qui l'entoure.
- Passez au LaTeX brut à tout moment. Les équations sont enregistrées en `$…$` ou `$$…$$` ordinaires, et s'affichent donc partout où Obsidian affiche des maths.

<details>
<summary>En savoir plus sur l'éditeur d'équations</summary>

- Ouvrez-le avec **Insérer → Équation**, en double-cliquant sur une équation, ou en appuyant sur Enter quand une équation est sélectionnée.
- Une équation sur sa propre ligne affiche de petits boutons dans son coin supérieur droit quand vous la survolez (sur un téléphone, touchez-la) : modifier, plus d'options (la mettre dans le texte, copier le LaTeX ou le Markdown) et supprimer.
- `^` et `_` ouvrent un exposant ou un indice. Les flèches haut et bas passent du numérateur au dénominateur.
- Annulez et rétablissez avec les boutons, ou avec `Ctrl+Z` et `Ctrl+Y`.
- **Formules courantes et équations récentes** : insérez une formule entière, comme les solutions d'une équation du second degré ou un écart type, puis modifiez les parties nécessaires.
- **Vos propres formules** : sélectionnez le bouton signet à côté de l'aperçu pour enregistrer l'équation actuelle sous un nom. Les formules enregistrées apparaissent sous **Mes formules** dans la palette, et un clic les insère.
- Une équation que vous ne modifiez pas est réécrite exactement telle qu'elle était.
- **Sur téléphone et tablette** : des boutons au-dessus de la zone d'édition permettent de passer à la case précédente ou suivante et de retirer la structure au curseur, car les claviers virtuels n'ont pas de flèches. Sur téléphone, la zone d'édition reste en haut pendant que vous faites défiler la palette. Sur téléphone, les modes Markdown et lecture ont la même barre d’état que le mode Word sous la barre d’outils : changer de mode ne déplace rien.
- **Rien de perdu par mégarde** : s'il reste des modifications non appliquées, Échap, un clic à l'extérieur ou la croix demandent d'abord s'il faut les abandonner. L'éditeur de diagrammes fait de même.

</details>

### Diagrammes

![Renommage d'une étape directement sur le diagramme, ajout de l'étape suivante, choix d'une couleur de remplissage et insertion de l'organigramme dans la note](docs/images/diagram.en.webp)

- **Onze types de diagrammes Mermaid disposent d'un formulaire** : organigramme, diagramme de séquence, diagramme de Gantt, diagramme circulaire, diagramme d'états, diagramme de classes, carte mentale, chronologie, diagramme ER, parcours utilisateur et graphique à quadrants.
- **Modification sur le diagramme** : sélectionnez un libellé dans l'aperçu pour le modifier sur place, ajoutez l'étape suivante ou choisissez une couleur de remplissage.
- **Libre** : écrivez n'importe quel code Mermaid avec un aperçu en direct, y compris pour les types sans formulaire, comme les graphes Git et les graphiques XY.
- Les diagrammes sont enregistrés comme des blocs de code Mermaid ordinaires. Un diagramme qui utilise une syntaxe non couverte par le formulaire s'ouvre en code, avec la raison affichée, pour que rien ne soit perdu.

<details>
<summary>En savoir plus sur l'éditeur de diagrammes</summary>

- Ouvrez-le avec **Insérer → Diagramme**, ou avec le bouton de modification d'un bloc Mermaid.
- Survolez un diagramme dans une note pour afficher les boutons de son coin supérieur droit : modifier, afficher le code, copier et supprimer. Supprimer retire tout le diagramme, et l'annulation le fait revenir.
- Sur le diagramme, appuyez sur Enter pour appliquer une modification, ou sur Tab pour l'appliquer et passer au libellé suivant. Renommer un participant, un état, une classe ou une entité renomme toutes ses références.
- **Apparence** : choisissez un thème Mermaid pour un seul diagramme, et une couleur de remplissage pour chaque étape d'un organigramme.
- **Aperçu** : zoomez avec les boutons, ou avec `Ctrl` et la molette de la souris. Un diagramme est affiché à sa taille réelle au lieu d'être réduit jusqu'à rendre le texte illisible, et un bouton ajuste tout le diagramme à la largeur de l'aperçu.
- **Se repérer** : placez le curseur sur une ligne du formulaire et l'aperçu entoure l'élément correspondant. Sélectionnez un élément dans l'aperçu et le formulaire saute à sa ligne.
- **Vos propres modèles** : enregistrez le diagramme actuel sous un nom depuis **Mes modèles**, et repartez-en la prochaine fois. Dans les paramètres, vous choisissez le contenu initial d'un nouveau diagramme et les types intégrés à lister.
- **Longs diagrammes** : les listes du formulaire affichent quarante lignes à la fois et se filtrent en tapant, si bien qu'un organigramme de plusieurs centaines d'étapes reste rapide à modifier. Dans une note, un diagramme très haut est réduit à une hauteur fixe avec un bouton pour l'afficher en entier, et les diagrammes ne sont dessinés qu'au moment où vous les faites défiler jusqu'à l'écran.
- Les types de diagrammes plus récents ne sont dessinés que si la version de Mermaid intégrée à Obsidian les prend en charge.
- **Sur téléphone** : l'aperçu reste en haut avec le formulaire en dessous, et les champs et boutons sont dimensionnés pour le tactile.

</details>

### Et plus encore

<details>
<summary>Tout afficher : propriétés, images, liens, rechercher et remplacer, barre d’état, curseur…</summary>

- **Barre d'état** avec le nombre de mots, l'état de l'enregistrement, des boutons pour passer du mode Word au Markdown ou au mode lecture, l'affichage des propriétés et le zoom. Les modes Markdown et lecture gardent les mêmes boutons et comptent les mots de la même façon. Vous pouvez désactiver cela dans les paramètres. Elle n'affiche que le nombre de mots, sans compter les symboles Markdown ni les adresses des liens ; le nombre de caractères et le temps de lecture sont dans son info-bulle. Pour obtenir les mêmes nombres que le compteur intégré d'Obsidian, changez « Méthode de comptage des mots » dans les paramètres. Sur téléphone, elle est désactivée par défaut ; voir « Pas de barre d'état sur téléphone » plus haut.
- **Chemin de la note et copie du chemin** : sur ordinateur, la barre d'état affiche le dossier et le nom de fichier de la note. Un clic ou un clic droit permet de copier le chemin dans le coffre, le chemin complet sur votre ordinateur, l'URL Obsidian, le nom du fichier ou le dossier. Un clic droit sur un lien, une intégration ou une image du document affiche le fichier visé et permet de copier son chemin de la même façon.
- **Les lignes vides restent visibles** : plusieurs lignes vides de suite dans le Markdown apparaissent comme des paragraphes vides, comme si vous aviez appuyé plusieurs fois sur Entrée dans Word. Supprimez-en un et une ligne vide disparaît ; celles que vous ne touchez pas sont enregistrées telles quelles.
- **Un curseur plus agréable et réglable** : le curseur est un trait fin arrondi de la couleur d'accentuation, qui glisse pendant la saisie et s'estompe doucement au repos. Dans les réglages, vous choisissez la forme (trait fin, trait épais, bloc, souligné ou curseur du système), la couleur, le clignotement et sa vitesse, et le déplacement fluide. Il fonctionne aussi sur téléphone et tablette (il suit aussi le doigt pendant un appui long pour faire glisser une sélection), et les réglages en montrent un aperçu en direct.
- **Propriétés** sous forme de formulaire : les étiquettes et les liens apparaissent comme des pastilles que vous pouvez sélectionner pour les ouvrir, les valeurs imbriquées apparaissent en arborescence, et vous pouvez changer le type d'une propriété ou la renommer depuis son icône. **Voir les propriétés**, dans l'onglet Affichage et la barre d'état, les affiche sans remonter en haut et permet de filtrer une longue liste. Le bouton en forme d'épingle dans l'en-tête des propriétés (ou un paramètre) épingle une fine barre de propriétés en haut pendant le défilement ; cliquez dessus pour voir la liste complète. Vous pouvez afficher les propriétés dans un bloc avec bordure et fond, avec une bordure seule, ou dans un style minimal sans bordure.
- **Images** : collez ou choisissez une image, puis faites glisser pour la redimensionner.
- **Liens** vers des notes, des titres et des pages web, avec une petite barre d'outils qui apparaît quand le curseur est sur un lien.
- **Rechercher et remplacer**, avec les options mot entier et expression régulière.
- **Barre latérale du plan** et repli des titres.
- **Intégrations** : les notes, titres, fichiers audio, vidéos, PDF et liens YouTube intégrés s'affichent sur place. Les requêtes Dataview et les blocs de code d'autres plugins s'affichent sous forme de résultats.
- **Notes de bas de page** : insérez une note de bas de page, survolez son numéro pour la lire et modifiez son texte sans toucher à la syntaxe.
- **Encadrés** (y compris repliables), **listes de tâches** avec des statuts personnalisés comme `[/]` et `[-]`, **étiquettes** et **blocs de code** avec coloration syntaxique et numéros de ligne en option ; cliquez sur le nom du langage pour le choisir dans une liste avec recherche, ou tapez-en un autre.
- **Marques de mise en forme** comme `¶`, et un outil de nettoyage des caractères invisibles ou parasites.
- **Collez du texte Markdown** et convertissez-le en texte mis en forme en une étape.
- **Gestion des conflits de synchronisation** : si une note change sur le disque alors que vous avez des modifications non enregistrées, vous choisissez la version à garder.
- **Liste des raccourcis** : faites une recherche ou choisissez une catégorie, et sélectionnez un raccourci pour voir une courte animation de ce qu'il fait. Une case à cocher en bas active ou désactive les info-bulles détaillées.
- Interface en chinois traditionnel, taïwanais (caractères Han), cantonais, chinois simplifié, anglais, japonais, coréen, vietnamien, français, allemand, espagnol, arabe et hébreu.

Tout ce que Word Mode ne peut pas modifier visuellement, comme un bloc HTML, s'affiche sous forme de bloc brut et est enregistré sans modification. Survolez-le, ou un bloc de note de bas de page ou de commentaire, pour afficher dans son coin supérieur droit des boutons pour le modifier, le copier ou le supprimer. Supprimer une note de bas de page retire aussi ses appels dans le texte.

</details>

## Prise en main

### Installation

Nécessite Obsidian 1.5.7 ou une version ultérieure.

1. Téléchargez `main.js`, `manifest.json` et `styles.css` depuis la [dernière version](https://github.com/NatLee/obsidian-word-mode/releases/latest).
2. Copiez les trois fichiers dans `<votre coffre>/.obsidian/plugins/natlee-word-mode/`.
3. Dans Obsidian, ouvrez **Paramètres → Plugins communautaires** et activez **Word Mode**.

### Utilisation

Une fois le plugin activé, les notes Markdown s'ouvrent en mode Word.

- Pour passer du mode Word au Markdown et inversement, sélectionnez le bouton en haut à droite de la note, ou appuyez sur `Ctrl+E` (`Cmd+E` sur macOS).
- Pour ouvrir une note dans un mode précis, faites un clic droit sur la note et sélectionnez **Ouvrir en mode Word** ou **Ouvrir en Markdown**.
- Pour exclure une seule note du mode Word, ajoutez `word-mode: false` à ses propriétés.
- Pour exclure des dossiers entiers du mode Word, listez-les dans **Paramètres → Word Mode → Dossiers exclus du mode Word**.

Les paramètres sont regroupés par catégories, avec une rangée d'onglets en haut qui affiche une catégorie à la fois. Pour trouver un paramètre sans connaître sa catégorie, tapez dans le champ de recherche au-dessus des onglets. Il suggère les paramètres correspondants pendant la saisie, cherche aussi dans les options des listes déroulantes et dans les noms des paramètres dans d'autres langues (vous pouvez taper en anglais alors que l'interface est en français), et vous amène à celui que vous choisissez. Les catégories qui comptent beaucoup de réglages sont divisées en sections titrées ; par exemple, dans « Affichage », les réglages du curseur sont réunis dans la section « Curseur », avec un aperçu en direct en haut.

### Commandes

<details>
<summary>Afficher les commandes</summary>

| Commande | Description |
| --- | --- |
| Modifier la note actuelle en mode Word | Passe la note actuelle en mode Word. |
| Modifier la note actuelle en Markdown | Ramène la note actuelle dans l'éditeur Markdown. |
| Basculer mode Word / Markdown | Passe de l'un à l'autre. |
| Afficher/masquer la barre latérale du plan | Affiche ou masque le plan. |
| Rechercher | Recherche dans la note actuelle. |
| Rechercher et remplacer | Recherche et remplace dans la note actuelle. |
| Plan : aller à un titre | Va à un titre de la note actuelle. |
| Afficher les raccourcis clavier | Liste tous les raccourcis du mode Word. |

</details>

Aucune commande n'a de raccourci par défaut. Vous pouvez attribuer les vôtres dans **Paramètres → Raccourcis clavier**.

## Confidentialité et informations

- **Utilisation du réseau** : uniquement pour afficher le contenu web vers lequel vos notes pointent déjà. Si une note contient une image, un fichier audio ou une vidéo provenant d'une adresse web, le mode Word le charge depuis cette adresse. Si une note intègre un lien YouTube, le mode Word affiche le lecteur YouTube, qui se connecte à `youtube.com`. C'est le même contenu que l'éditeur d'Obsidian charge pour cette note. Le plugin n'envoie aucune de vos notes ni aucune de vos données nulle part.
- **Télémétrie** : aucune.
- **Compte et paiement** : non requis.
- **Fichiers hors de votre coffre** : jamais lus ni écrits.
- **Noms des fichiers de votre coffre** : le plugin liste les fichiers de votre coffre pour les proposer dans les sélecteurs de liens, d'images et de modèles, ainsi que dans les suggestions après `[[`. Cette liste reste sur votre appareil.
- **Presse-papiers** : lu uniquement quand vous sélectionnez **Coller** dans la barre d'outils ou le menu contextuel, et écrit uniquement quand vous sélectionnez **Couper**, **Copier** ou un bouton de copie.
- **Fichiers créés par le plugin** : les images que vous collez sont enregistrées dans votre dossier des pièces jointes. Si vous choisissez de garder les deux versions lors d'un conflit de synchronisation, votre version est enregistrée en copie à côté de la note.

## Limites connues

- Sur téléphone et tablette, seul un vrai iPhone a servi aux tests ; les appareils Android et l’iPad n’ont pas été testés sur du vrai matériel.
- Certains boutons de la barre d'outils affichée en mode Markdown et lecture appellent des commandes intégrées d'Obsidian et n'ont pas tous été testés individuellement.
- Les traductions autres que le chinois traditionnel et l'anglais n'ont pas été relues par des locuteurs natifs.
- En arabe et en hébreu, le texte est traduit mais la barre d'outils et les boîtes de dialogue gardent leur disposition de gauche à droite.
- Les résultats de diagrammes et de requêtes, les intégrations et les aperçus de page sont dessinés par Obsidian. Ils sont couverts par des tests automatisés qui simulent Obsidian, mais n'ont pas été vérifiés avec chaque plugin et chaque thème.
- L'apparence d'un diagramme (thème Mermaid) et les couleurs de remplissage des organigrammes sont dessinées par Mermaid dans Obsidian. Elles ont été vérifiées avec Mermaid lui-même, pas avec chaque thème Obsidian.

## Contribuer

Les rapports de bugs et les idées sont les bienvenus dans les [Issues](https://github.com/NatLee/obsidian-word-mode/issues). Pour compiler le plugin, lancer les tests, comprendre son fonctionnement interne ou publier une version, lisez le [guide du développeur (en anglais)](docs/development.md).

## Remerciements

Word Mode intègre ces bibliothèques open source :

- [ProseMirror](https://prosemirror.net) par Marijn Haverbeke et ses contributeurs, licence MIT.
- [markdown-it](https://github.com/markdown-it/markdown-it) et [markdown-it-mark](https://github.com/markdown-it/markdown-it-mark), licence MIT.
- [entities](https://github.com/fb55/entities), licence BSD 2-Clause.

## Licence

[Licence MIT](LICENSE).
