<img src="images/readme/header-small.jpg" >

# A. Préparatifs <!-- omit in toc -->

Vous commencez maintenant à avoir l'habitude, je ne rentrerai donc pas dans les détails mais voici les différentes étapes pour le lancement du projet en mode [TL;DR](https://en.wiktionary.org/wiki/tl;dr)

1. **Commencez par fork le TP sur https://gitlab.univ-lille.fr/react/tps/tp7/-/forks/new**

	- **placé dans le dossier qui a été créé pour vous ici `https://gitlab.univ-lille.fr/react/2025-2026/groupe-X/NOM-prenom`** (_champ `namespace`_)

		> ⚠️ _attention, remplacez bien vos groupe, nom et prénom !_
	- **en mode "private"** (_champ `Visibility Level`_)

2. **Tapez dans un terminal :**
	```bash
	cd chemin/vers/votre/workspace
	git clone https://gitlab.univ-lille.fr/react/2025-2026/groupe-X/NOM-prenom/tp7.git
	codium tp7
	```
	> 🧠 _Pensez à nouveau à bien remplacer vos groupe, nom et prénom !_

3. **Puis dans 2 [terminaux splittés](https://code.visualstudio.com/docs/terminal/basics#_groups-split-panes)** (_côte à côte`_) :
	```bash
	npm i
	npm start
	```
	et :
	```bash
	npx tsc --watch
	```

	> ℹ️ _Si vous souhaitez plus de précisions sur les commandes précédentes et l'installation  / configuration du projet, vous pouvez vous référer au chapitre [A. Préparatifs](https://gitlab.univ-lille.fr/react/tps/tp2/-/blob/cours-iut/A-preparatifs.md) du TP2 ou simplement me demander de l'aide_ 😄

4. **Lancez l'API REST/JSON** dans un autre terminal intégré de VSCodium :
	```bash
	cd chemin/vers/votre/workspace/api-server && npm start
	```
	> ℹ️ _Pas besoin de lancer le serveur dans un terminal splitté, il n'affiche rien d'intéressant dans le terminal, donc pas besoin de garder un oeil dessus contrairement au compilateur `tsc` et à `vite`._

5. **Lancez votre site en mode "debug dans vscode"** : tapez <kbd>CTRL</kbd>+<kbd>SHIFT</kbd>+<kbd>P</kbd> puis sélectionnez `"Debug: Select and start debugging"` ou appuyez simplement sur la touche <kbd>F5</kbd>.

	Le résultat attendu est le suivant :

	<img src="images/readme/screen-00.png" >

6. **Avant de vous lancer dans ce TP, prenez 5 à 10 minutes pour lire le code contenu dans le dossier `/src`** et comparez-le avec votre code du précédent TP.

	**C'est important de bien comprendre le code qui vous est fourni car il servira de base aux exercices de ce TP** : si des points ne sont pas clairs, interrogez votre encadrant.e de TP !

	**Attention : si vous n'aviez pas eu le temps de terminer le précédent TP**, portez une attention toute particulière aux fichiers :
	- `Navigator.tsx`
	- `VideoList.tsx` et `VideoThumbnail.tsx`
	- `VideoForm.tsx`
	- `VideoDetail.tsx`

## Étape suivante <!-- omit in toc -->
Si tout fonctionne, vous pouvez passer à l'étape suivante : [B. Les bases de Redux](B-les-bases.md)