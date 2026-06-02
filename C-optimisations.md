<img src="images/readme/header-small.jpg" >

# C. Optimisations <!-- omit in toc -->

**Comme vu précédemment, notre début d'intégration de redux souffre de pas mal d'imperfections. Cette partie du TP va nous permettre de les corriger une à une.**

> 📖 **Ce TP s'accompagne d'un pdf de cours "bonus" qui contient des slides que vous n'avez pas vues pendant l'amphi mais qui expliquent les différents concepts qu'on va aborder dans ce TP. A chaque exercice correspond un chapitre du pdf bonus, prenez bien soin de lire la ou les slides associées avant de vous lancer dans chaque exercice !**

## Sommaire <!-- omit in toc -->
- [C.1. Les action creators](#c1-les-action-creators)
- [C.2. Redux-thunk \& les action creators asynchrones](#c2-redux-thunk--les-action-creators-asynchrones)
- [C.3. CombineReducers](#c3-combinereducers)
	- [C.3.1. Le problème du reducer](#c31-le-problème-du-reducer)
	- [C.3.2. Migrer VideoDetail à redux](#c32-migrer-videodetail-à-redux)
	- [C.3.3. Mise en oeuvre de combineReducers](#c33-mise-en-oeuvre-de-combinereducers)
- [C.4. Conclusion](#c4-conclusion)

## C.1. Les action creators
_Maintenant que l'on est capables d'agir sur le contenu du store à l'aide d'une **action**, nous allons optimiser l'écriture de notre code grâce à un "action creator"._

> <details><summary>📖 <em>C'est quoi un "action creator" ?</em></summary>
>
> _La réponse se trouve dans le pdf du cours_ ☝️🤓
> </details>

1. **Pour commencer on va externaliser la création de notre action dans un module à part de la vue** (_meilleure répartition des responsabilités_). Nous allons donc coder un **"action creator"** (*fonction de création d'action*) :
	- Créez un fichier `src/features/list/actions.ts`
	- Codez et exportez une fonction nommée `fetchVideos(data)` qui retournera le même objet que l'action actuellement créée dans le `useEffect` de la `VideoList` (_vous pouvez copier/coller !_)
	- Pour la propriété `type` de l'action retournée, plutôt que d'utiliser une chaîne de caractères en dur, créez et exportez une constante `listFulfilled` dont la valeur sera la chaîne de caractères `'list/fulfilled'`. Utilisez cette constante dans le `type` de l'action retournée.

2. Dans le `useEffect()` de la `VideoList` **utilisez l'action creator `fetchVideos(data)`** en remplacement de l'objet littéral jusque là utilisé pour construire l'action. Envoyez à `fetchVideos()` les vidéos retournées par l'appel AJAX

3. Dans le reducer (`src/app/rootReducer.ts`) **prenez en charge l'action** dispatchée par l'action creator `fetchVideos()` :
	- importez la constante `listFulfilled` de l'action creator
	- testez si le type de l'action reçue correspond à la constante `listFulfilled`
	- retournez le nouveau state en y injectant la propriété `action.videos`

_Si tout s'est bien passé, tout fonctionne toujours comme avant, mais on a pu **alléger (un tout petit peu) le code de notre vue** (`VideoList`) et **simplifier la création de l'action**._

**Mais on peut aller encore plus loin dans l'allègement de la vue, en externalisant l'appel AJAX dans un action creator "asynchrone", voyons ça dans le prochain exercice...**

## C.2. Redux-thunk & les action creators asynchrones
_**Maintenant que l'on a créé notre premier action creator, nous allons en profiter pour le transformer en "action creator asynchrone"**. Cela nous permettra de décharger complètement notre vue de la **manipulation des données** puisque ce n'est clairement **PAS le travail d'une vue.**_

> <details><summary>📖 <em>Ça sert à quoi un action creator asynchrone ?</em></summary>
>
> _A nouveau, la réponse se trouve dans le pdf du cours_ ☝️🤓 _(cf. chapitre "redux-thunk")_
> </details>

1. **Installez donc `redux-thunk` :**
    ```bash
	npm i redux-thunk
    ```
	> 📖 _Comme vu dans le cours, `redux-thunk` va permettre de faire des action creators asynchrones, ce qui est utile justement quand on veut y faire des appels AJAX._

2. **Pour que l'action creator puisse faire des traitements asynchrones comme des appels AJAX, il faut ajouter le middleware `redux-thunk` dans le store** :
	```js
	import { applyMiddleware, createStore } from 'redux';
	import { thunk } from 'redux-thunk';
	// reste des imports ...

	const store = createStore(
		reducer,
		composeWithDevTools(
			applyMiddleware(thunk) // 👈 on ajoute le middleware thunk
		)
	);
    ```
3. Grâce à l'ajout de thunk, la fonction `dispatch()` de redux devient capable de recevoir des actions non seulement sous forme d'objet "classique" (_avec un type et des données_) mais aussi des actions sous forme de fonctions (_actions asynchrones_). On va donc créer des types qui permettront à TS d'accepter ce genre d'actions.

	Dans le fichier `app.tsx`, ajouter les exports suivants :
	```ts
	import { UnknownAction } from 'redux';
	import { ThunkAction } from 'redux-thunk';
	// ... reste des imports et création du store

	export type AppStore = typeof store;
	export type AppDispatch = AppStore['dispatch'];
	export type AppThunk<ReturnType = Promise<any>> = ThunkAction<
		ReturnType,
		RootState,
		unknown,
		UnknownAction
	>;
	// ...
	```

4. **Dans la `VideoList`, débarrassez le `useEffect()` de l'appel AJAX et ne conservez que le dispatch de `fetchVideos()`** (_mais **sans** paramètre_) :

	```js
	const dispatch: AppDispatch = useDispatch();
	useEffect(() => {
		const action = fetchVideos();
		dispatch(action);
	}, []);
	```

	> ℹ️ _L'appel AJAX que l'on avait avant a totalement disparu de la vue et va maintenant être géré par l'action creator lui-même ! (on y reviendra mais c'est justement le but principal de `redux-thunk` : débarrasser nos vues de la manipulation des données !)_

	> ℹ️ _**Important** : vous remarquerez qu'on a typé dispatch avec le type `AppDispatch` créé précédemment. C'est ce qui va permettre à TS d'accepter que notre action creator retourne une fonction et pas juste un objet littéral !_

	> 💡 _Si vous avez compris le principe du passage d'action au dispatch, vous pouvez simplifier le code ci-dessus en :_
	> ```js
	> useEffect(() => {
	> 	dispatch( fetchVideos() );
	> }, []);
	```

	À ce stade l'appli ne fonctionne plus puisqu'on a retiré l'appel AJAX de la vue mais on ne l'a pas encore ajouté dans l'action creator. C'est ce qu'on va faire maintenant...

5. **Modifiez l'action creator `fetchVideos()` (`src/features/list/actions.ts`) pour en faire un action creator asynchrone capable de lancer un appel AJAX** :


	- Au lieu de retourner directement un objet action, retournez une fonction anonyme
	- Dans cette fonction anonyme, lancez (_avec fetch_) l'appel AJAX vers le webservice `api/videos`
	- Une fois la réponse de l'API reçue, dispatchez une action (_à l'aide de la fonction `dispatch` reçue en paramètre de votre fonction_) dans laquelle la propriété `videos` correspond au tableau retourné par le webservice :


		> <details><summary>ℹ️ <em>Euh... on dispatch une action à l'intérieur d'un action creator ?! une action à l'intérieur d'une action ????</em> 🤯 …</summary>
		>
		> Oui !! En fait c'est justement le but de redux-thunk : **nous permettre de dispatcher des actions en dehors des vues**
		>
		> Grâce à cette technique on peut complètement débarrasser nos vues de la manipulation des données (ce qui est un peu la promesse de base de redux...) :
		> 1. nos vues se contentent de dire en gros "j'ai besoin de ça",
		> 2. l'action creator se débrouille pour charger les données, envoyer les actions qui vont bien au store/reducer,
		> 3. et une fois le state global mis à jour, la vue se rafraîchit automatiquement (grâce au hook `useSelector`)
		> </details>

	```js
	function fetchVideos(): AppThunk {
		return function (dispatch) {
			return fetch('http://localhost:8080/api/videos')
				.then(response => response.json())
				.then(data => {
					const action = { type: listFulfilled, videos: data };
					dispatch(action);
				});
		};
	}
	```


_**Ca y est ! Vous pouvez à nouveau tester l'application, l'appel AJAX doit se lancer et le résultat s'afficher dans la VideoList.**_ \
_**Bon, au niveau fonctionnel rien n'a changé par rapport au précédent TP, mais gros avantage : la vue ne manipule plus directement les données et ne fait plus d'appel AJAX !**_ 🤩

## C.3. CombineReducers
Même si l'on vient d'améliorer sensiblement la gestion des actions, il reste encore un problème : le reducer.

### C.3.1. Le problème du reducer
Actuellement le reducer est une seule grosse fonction qui gère tout le state global de l'application et toutes les actions. Au fur et à mesure que l'app va grandir, le reducer va devenir de plus en plus gros et impossible à maintenir.

C'est la raison pour laquelle on va chercher à scinder le reducer en plusieurs "petits" sous-reducers (*un par state*) à l'aide de la fonction `combineReducers`.


### C.3.2. Migrer VideoDetail à redux

Actuellement notre reducer ne gère que la liste des vidéos, mais `combineReducers` n'est intéressant que si on a plusieurs states différents.

Avant d'utiliser `combineReducers` on va donc d'abord chercher à "compléter" notre reducer actuel avec la gestion du state de `VideoDetail` (_qui pour le moment utilise un state local_).

En vous inspirant de ce qu'on a fait avec `VideoList`, migrez `VideoDetail` à Redux :
- créez un action creator
- prenez en charge l'action dans le reducer
- connectez la vue au store grâce aux hooks de redux

### C.3.3. Mise en oeuvre de combineReducers
Maintenant que notre reducer est un peu plus gros, on va pouvoir essayer de le découper en plusieurs morceaux avec `combineReducers`.

> 📖 _C'est le moment de lire le pdf du cours / chapitre "combineReducers" !_ 🤓

A l'aide de combineReducers découpez donc le reducer principal en 2 morceaux : 1 pour la liste et 1 pour le détail.

> 💡 _**Un conseil :** placez chaque sous-reducer dans le dossier `features` correspondant !_

> 💡 _Avec combineReducers on peut **calculer le type `RootState`** à partir des sous-reducers plutôt que de l'écrire à la main comme on le faisait jusque là._
>
> _Dans le fichier `app/rootReducer.ts` supprimez le type `RootState` et dans le fichier `app.tsx` recréez le comme ceci :_
> ```ts
> export type RootState = ReturnType<typeof rootReducer>;
> ```
> _en considérant que votre fonction de reducer s'appelle `rootReducer`, sinon adaptez le nom_

## C.4. Conclusion

**Avec ces 3 optimisations (action creators, redux-thunk, et combineReducers) on a déjà répondu en partie aux principaux problèmes qu'on avait constaté à la fin de la partie B.**

Par contre, non seulement la mise en place de toutes ces techniques n'est pas simple mais en plus il reste encore des problèmes (_notamment la gestion de l'[immutabilité _(wikipedia)_](https://fr.wikipedia.org/wiki/Objet_immuable) du state_).

C'est la raison pour laquelle si vous mettez en place redux dans **un vrai projet**, maintenant que vous connaissez les bases et les limites de redux, je vous conseille vivement d'utiliser [**redux-toolkit**](https://redux-toolkit.js.org) qui intègre de base :
- les redux devtools
- redux-thunk
- combineReducers
- la gestion de l'immutabilité du state
- et plein de fonctions qui permettent d'alléger le code ([createSlice _(doc)_](https://redux-toolkit.js.org/api/createSlice), [createAsyncThunk _(doc)_](https://redux-toolkit.js.org/api/createAsyncThunk), etc.)

🙌