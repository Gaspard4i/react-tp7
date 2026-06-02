<img src="images/readme/header-small.jpg" >

# B. Les bases de Redux <!-- omit in toc -->

<img src="images/readme/header-redux.png" >

_**Notre application est maintenant complète en terme de fonctionnalités. Mais au niveau architecture ce n'est pas encore vraiment génial.**_

_**En effet nos composants jouent à la fois le rôle de vues mais gèrent aussi les données via leur state, des appels AJAX, etc.**_

**Tout ça sera bientôt de l'histoire ancienne puisque dans ce TP nous allons migrer notre application à Redux !**


## Sommaire <!-- omit in toc -->
- [Avertissement ! ⚠️](#avertissement--️)
- [B.1. Installation de redux](#b1-installation-de-redux)
- [B.2. Accéder au state en lecture : la VideoList](#b2-accéder-au-state-en-lecture--la-videolist)
- [B.3. Redux devtools](#b3-redux-devtools)
- [B.4. Modifier le state grâce aux actions](#b4-modifier-le-state-grâce-aux-actions)
	- [B.4.1. Principe](#b41-principe)
	- [B.4.2. Mise en oeuvre des actions](#b42-mise-en-oeuvre-des-actions)
- [B.5. Récap](#b5-récap)

## Avertissement ! ⚠️
*Si développer une application Redux en partant de zéro est assez aisé, convertir un projet existant pour y intégrer redux n'est pas si simple : beaucoup de modifications sont à apporter au code avant de pouvoir tester le résultat.*

*Il ne sera donc possible de tester le bon fonctionnement de vos modifications **qu'après avoir tout converti** ! <br>Alors, accrochez vous, c'est parti !*


## B.1. Installation de redux
1. Stoppez le serveur de développement et **installez redux et react-redux :**
    ```bash
    npm i redux react-redux
    ```
2. **Réorganisez les fichiers selon la structure suivante** et modifiez les imports en conséquence :
	```bash
	src/
	  ├─ app.tsx
	  ├─ app/
	  │   ├─ Navigator.tsx
	  │   └─ Menu.tsx
	  └─ features/
	      ├─ comments/
	      │   ├─ CommentList.tsx
	      │   ├─ CommentForm.tsx
	      │   └─ CommentRenderer.tsx
	      ├─ detail/
	      │   ├─ VideoDetail.tsx
	      │   └─ VideoPlayer.tsx
	      ├─ list/
	      │   ├─ VideoList.tsx
	      │   └─ VideoThumbnail.tsx
	      └─ newVideo/
	          └─ VideoForm.tsx
	```
	> <details><summary>ℹ️ <em>D'où ça vient cette structure de dossiers ?</em></summary>
	>
	> _Cette structure correspond à celle recommandée par redux : un dossier par "fonctionnalité" (feature) https://redux.js.org/style-guide/#structure-files-as-feature-folders-with-single-file-logic._
	>
	> _Ici on a découpé l'application en 4 features différentes pour bien comprendre le principe mais il est probable que dans un vrai projet avec plus de fonctionnalités on aurait regroupé plusieurs de ces features (voire toutes) ensemble car elles concernent plus ou moins toutes la même chose : les vidéos._
	> </details>

3. Relancez ensuite le serveur de développement avec :
	```bash
	npm start
	```


## B.2. Accéder au state en lecture : la VideoList
1. **Pour commencer on va créer le reducer.** Créez un fichier `src/app/rootReducer.ts` et codez-y un reducer de base, comme ceci :
	```ts
	import type { UnknownAction } from 'redux';
	import type { Video } from '../types';

	export interface RootState { // type du state
		list: Video[];
	}
	const initialState = { // state initial
		list: [],
	};

	// reducer
	export default function reducer(
		state: RootState = initialState,
		action: UnknownAction // type d'action "générique" fourni par redux
	): RootState {
		return state;
	}
	```

	> <details><summary>ℹ️ <em>Quelques explications...</em></summary>
	>
	> _**Notez bien que :**_
	>
	> - _Dans le reducer on commence toujours par définir le type et la valeur initiale du state_
	> - _Le reducer reçoit toujours le `state` courant et l'`action` qui vient de se produire_
	> - _On affecte `initialState` comme valeur par défaut au `state` directement dans les paramètres de la fonction_
	> - _pour le moment le state `list` est initialisé avec un tableau vide (`[]`)_
	> - _notre reducer retourne le state reçu en paramètre tel quel, sans lui appliquer aucune modification (**pour l'instant !**), c'est ça qui va permettre de remplir le state du store au lancement de l'app._
	> </details>

2. **Une fois le reducer créé, connectez `VideoList` à Redux** :
	- Au lieu d'utiliser un state local (_avec `useState`_) récupérez les vidéos depuis le state global de redux grâce au **hook [`useSelector()`](https://react-redux.js.org/next/api/hooks#useselector)** (_en remplacement du `useState()` donc_)
	- Commentez tout le `useEffect()` dont on n'a pour le moment plus besoin (_pour l'instant on charge juste le state initial, on modifiera ce `useEffect()` par la suite_)

3. **Modifiez le fichier `app.tsx`** :
	- Créez le store de l'application à l'aide de la fonction `createStore( rootReducer )`

		> <details><summary>ℹ️ <em>Pourquoi vscode "barre" la fonction `createStore` ?</em></summary>
		>
		> _vscode vous indique que la fonction `createStore` est dépréciée. C'est le cas depuis la version 4.2.0 sortie le 18 avril 2022 https://github.com/reduxjs/redux/releases/tag/v4.2.0._
		>
		> _Pour le moment vous pouvez ignorer cet avertissement, nous verrons plus tard pourquoi cette dépréciation, et comment y remédier._
		> </details>

	- Dans l'appel à la méthode `root.render()`, utilisez le composant `<Provider>` autour du `BrowserRouter`. Cela permettra de rendre le `state` redux accessible dans nos différents composants et notamment dans la `VideoList` (_n'oubliez pas de passer le `store` au `Provider` !_).

_**A ce stade, la compilation doit fonctionner et le site s'afficher sans erreur dans la console !**_

<img src="images/readme/screen-01.png" />

_**En revanche on constate que la `VideoList` est vide et le loader ne disparaît pas.**_

**Pas de panique :** c'est tout à fait normal, puisque le state initial contenu dans le store a été **initialisé avec un tableau vide** (_cf. [B.2.1.](#b2-accéder-au-state-en-lecture-la-videolist)_) !

Pour s'assurer que votre code fonctionne tout de même, **ajoutez des vidéos en dur dans la propriété `list` du initialState** du reducer (_vous pouvez copier/coller des vidéos depuis le fichier [`data.ts` des précédents TPs](https://gitlab.univ-lille.fr/react/tps/tp5/-/blob/cours-iut/src/data.ts)_) : si tout se passe bien, les vidéos que vous avez mises dans le `initialState` doivent s'afficher dans la `VideoList` !

<img src="images/readme/screen-02.png" />

<br><br>

## B.3. Redux devtools
Avant d'aller plus loin dans ce TP on va prendre quelques secondes pour installer l'extension Redux Devtools. Cette extension est indispensable pour travailler efficacement avec Redux pour plein de raisons (_aide à l'identification de l'origine des bugs, time travel, export/import, etc._).

1. **Installez l'extension Redux Devtools** dans votre instance de Chrome en mode debug : https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd

2. Stoppez le serveur de développement et **installez** le paquet npm des redux-devtools :
	```bash
	npm i @redux-devtools/extension
	```
	Relancez ensuite le serveur de dev avec `npm start`.

3. Configurez ensuite le store pour permettre à l'extension Redux Devtools d'inspecter votre appli :
	```js
	import { composeWithDevTools } from '@redux-devtools/extension';

	const store = createStore( reducer, composeWithDevTools() );
	```

	> ℹ️ _Pour plus d'infos sur l'installation et la configuration de Redux Devtools rdv ici : https://github.com/reduxjs/redux-devtools_

4. Une fois Redux Devtools configuré dans le store, et l'extension installée dans votre navigateur, **vous pouvez lancer le site, ouvrir les devtools du navigateur et y trouver un onglet "Redux"** (_si vous ne voyez pas l'onglet "Redux", fermez puis relancez votre navigateur_)

	Vous pouvez y voir les actions qui sont lancées par votre appli (*pour le moment une seule, l'action `@@INIT`*) et inspecter le contenu du state global !

	<img src="images/readme/screen-03.png" />

## B.4. Modifier le state grâce aux actions

### B.4.1. Principe
_**Maintenant que l'on est capables d'accéder en lecture au contenu du store et que l'on est équipés en outil de debug, nous allons nous atteler à la modification du store grâce aux actions et au reducer**._

Pour cela nous allons repartir d'un tableau vide dans le state initial et le remplir à l'aide d'une action déclenchée à la fin de l'appel AJAX vers l'api `GET /api/videos`.

**Concrètement, on aura, dans l'ordre** (_ne codez pas tout de suite, on va le faire pas à pas après_) :
1. **Un premier render** avec une liste vide (_et donc le loader qui s'affiche_)
2. Le déclenchement de l'**appel AJAX** vers l'api `GET /api/videos`
3. Une fois l'appel terminé, le **dispatch d'une action** par la `VideoList` avec, dans l'action, le tableau des vidéos retourné par l'api
4. Le **remplissage du state par le reducer** (_grâce aux données contenues dans l'action dispatchée juste au dessus_)
5. Et enfin, **un 2e render avec cette fois la liste remplie** (_grâce à la mise à jour du state par le reducer à l'étape 4_)

**En fait c'est le fonctionnement "classique" d'une application web** : au lancement la plupart des applis récupèrent des données depuis un webservice distant, et se mettent à jour une fois les données reçues.

_**Si vous avez compris l'idée, allons-y :**_

### B.4.2. Mise en oeuvre des actions

1. **Au lieu de mettre en dur la liste des vidéos dans le `reducer`, nous allons maintenant redémarrer avec une liste vide dans le  `initialState`**. C'est l'action que la `VideoList` va déclencher qui lui enverra la liste des vidéos : remettez donc un tableau vide dans la propriété `list` du `initialState`

2. **Dé-commentez le `useEffect()` du composant `VideoList`, puis, à la fin de l'appel AJAX** (_dans le dernier `.then()` du fetch_) :
	- Supprimez l'appel à `setVideos` et remplacez le par une fonction fléchée vide :
		```ts
		fetch('http://localhost:8080/api/videos')
			.then(response => response.json())
			.then(data => {
				// ...
			});
		```
	- Dans la fonction fléchée, créez une constante nommée `action` contenant un objet littéral avec deux propriétés :
		* Une propriété `type` qui vaudra la chaîne de caractères `'list/fulfilled'` (_'fulfilled' signifie "rempli", "accompli" en anglais, ce qui correspond bien à notre situation et colle avec les conventions de nommage couramment employées avec redux_)
		* Une propriété `videos` qui aura comme valeur le tableau retourné par le serveur
	- Envoyez cette action au store à l'aide du **hook [`useDispatch()`](https://react-redux.js.org/api/hooks#usedispatch)** :
  		```js
		dispatch( action );
		```

		> <details><summary>📖 <em>Pour rappel les hooks ne peuvent pas être invoqués dans des blocs de code !</em></summary>
		>
		> _En effet, comme déjà vu dans le chapitre sur les hooks, et comme indiqué dans [la doc de react](https://reactjs.org/docs/hooks-rules.html#only-call-hooks-at-the-top-level), les hooks doivent obligatoirement être appelés dans le corps de la fonction, à la "racine"._
		>
		> _Par exemple on ne peut pas écrire ceci :_
		> ```js
		> if ( Math.random()>0.5 ) {
		> 	const [monState, setMonState] = useState(42); // ❌ interdit
		> 	console.log(monState);
		> }
		> ```
		> _il faut obligatoirement "sortir" l'appel au hook en dehors du `if` :_
		> ```js
		> const [monState, setMonState] = useState(42); // ✅ ok
		> if ( Math.random()>0.5 ) {
		> 	console.log(monState);
		> }
		> ```
		>
		> _De la même manière, votre appel à `useDispatch()` doit donc se faire **en dehors du `useEffect()`** !_
		> </details>

3. **Dans le reducer (`src/app/rootReducer.ts`) prenez en charge cette action** :
	- Testez si le type de l'action reçue correspond à `'list/fulfilled'`
	- Retournez un **NOUVEAU state** en utilisant `action.videos`
		> <details><summary>⚠️ <em>ATTENTION : on ne modifie JAMAIS directement le state reçu…</em></summary>
		>
		> _Le reducer doit toujours retourner un nouveau state à chaque fois !_
		>
		> _La technique souvent employée est d'utiliser le spread operator de manière à cloner le state actuel :_
		> ```js
		> return {
		> 	...state, // clone
		> 	// ici on peut mettre les propriétés modifiées
		> }
		> ```
		> _Notez bien que cette technique est limitée car elle ne fait pas un [deep clone (mdn)](https://developer.mozilla.org/fr/docs/Glossary/Deep_copy). C'est notamment pour ça que des vrais projets on utilise plutôt des libs comme [immer.js](https://immerjs.github.io/immer/) qui gèrent ça bien. D'ailleurs immer.js est intégrée de base dans [redux-toolkit](https://redux-toolkit.js.org/) !_
		> </details>


<br>

_**Ca y est ! Vous pouvez à nouveau tester l'application, la VideoList doit se remplir après l'affichage initial. Au niveau fonctionnel, rien n'a changé par rapport à l'avant Redux, mais du point de vue architecture et robustesse du code, on se sent (un peu) mieux !**_

<img src="images/readme/screen-04.png" />

## B.5. Récap

**Si vous avez survécu jusque là, bravo !** 🍻

**Récapitulons.** On a pu voir comment :
- installer redux
- réorganiser le projet
- lire les informations qui se trouvent dans le state redux grâce à `useSelector()`
- et enfin modifier le state grâce aux actions et à `useDispatch()`

Tout ça c'est la base de Redux, mais on voit déjà que le code est largement perfectible :
- c'est pas très robuste (_on utilise des chaînes de caractères pour les types d'action qu'on copie/colle dans la vue et le reducer_)
- c'est très verbeux (_beaucoup de répétitions : les `if` dans le reducer, le clone systématique du state, etc._)
- c'est pas "scalable" (_si l'app grandit on va avoir un reducer de 10000 lignes, avec plein de if/elseif, ça va être l'enfer à maintenir_)
- pire, la promesse initiale de débarrasser nos vues de la manipulation des données n'est pas respectée (_notre vue VideoList fait toujours un appel AJAX !_).

Heureusement, vous vous en doutez, **il existe des solutions** à TOUS ces problèmes et c'est ce que nous allons maintenant voir dans la partie [C. Optimisations](./C-optimisations.md)
