# axel-api-cinema

API REST réalisée avec **Express** qui permet de consulter une liste de films et de réalisateurs (mini-projet API Cinéma).

## Installation et lancement

```bash
npm install      # installe Express et Nodemon
npm start        # démarre le serveur avec Node.js
npm run dev      # démarre le serveur avec Nodemon (redémarre à chaque modification)
```

Le serveur écoute sur **http://localhost:3000**.

## Routes de l'API

| Route | Description |
|---|---|
| `GET /` | message d'accueil |
| `GET /api/films` | liste des films (filtres facultatifs : `genre`, `annee`, `dureeMax`) |
| `GET /api/films/:id` | détail d'un film |
| `GET /api/films/nombre` | nombre total de films |
| `GET /api/films/aleatoire` | un film au hasard |
| `GET /api/films/plus-long` | le film le plus long |
| `GET /api/realisateurs` | liste des réalisateurs (filtre facultatif : `pays`) |
| `GET /api/realisateurs/:id` | détail d'un réalisateur |
| `GET /api/realisateurs/:id/films` | films d'un réalisateur |

Erreurs renvoyées sous la forme `{ "message": "..." }` :
- `400` : `L'identifiant doit être un nombre`, `L'année doit être un nombre`, `La durée doit être un nombre`
- `404` : `Film introuvable`, `Réalisateur introuvable`

## Tests avec Postman

La collection **API Cinéma** est dans le dossier `postman/collections/API Cinéma/`. Elle contient un dossier par version (v0 à v5 + Bonus) et chaque requête a des tests automatiques (onglet *Scripts* → *Post-response*) qui vérifient le code HTTP et le contenu de la réponse.

Pour lancer les tests :
1. démarrer le serveur avec `npm run dev` ;
2. dans Postman, ouvrir une requête et cliquer sur **Send** : le résultat des tests s'affiche dans l'onglet **Test Results** ;
3. ou clic droit sur la collection → **Run** → **Start run** pour tout tester d'un coup.

### La variable `{{baseUrl}}`

Toutes les requêtes commencent par `{{baseUrl}}` au lieu de `http://localhost:3000`, par exemple :

```
{{baseUrl}}/api/films/1
```

**Pourquoi ?** Si l'adresse du serveur change (autre port, serveur en ligne...), il suffit de modifier la valeur à **un seul endroit** au lieu de modifier les 35 requêtes une par une.

**Comment c'est fait :** `baseUrl` est une **variable de collection**. Elle appartient à la collection *API Cinéma* et toutes ses requêtes peuvent l'utiliser.

1. Dans Postman, cliquer sur la collection **API Cinéma**, puis sur l'onglet **Variables**.
2. Ajouter une variable :
   - nom (*Variable*) : `baseUrl`
   - valeur (*Value*) : `http://localhost:3000`
3. Enregistrer (`Ctrl + S`).
4. Dans l'URL de chaque requête, écrire `{{baseUrl}}` suivi du chemin de la route. Les doubles accolades `{{ }}` indiquent à Postman de remplacer le nom par la valeur de la variable au moment de l'envoi. Quand la variable est reconnue, elle s'affiche en couleur dans la barre d'URL, et en la survolant on voit sa valeur.

Dans le fichier de la collection (`postman/collections/API Cinéma/.resources/definition.yaml`), la variable est enregistrée ainsi :

```yaml
variables:
  baseUrl: http://localhost:3000
```

> Remarque : la collection a d'abord été écrite dans le fichier `API-Cinema.postman_collection.json` (format d'export standard de Postman), où la variable est déclarée dans la partie `"variable"`, puis importée dans Postman avec **Import** (`Ctrl + O`). Postman l'a ensuite enregistrée dans le dossier `postman/collections/`.

## Versions (commits)

- `v0 - Mise en place du projet`
- `v1 - Liste des films`
- `v2 - Détail d'un film`
- `v3 - Filtrer les films`
- `v4 - Statistiques et film au hasard`
- `v5 - Les réalisateurs`
- `bonus - Filtres supplémentaires`
