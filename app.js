// =====================================================================
//  API Cinéma — serveur Express
//  Lancer avec : npm start (Node.js) ou npm run dev (Nodemon)
// =====================================================================

// On importe le module Express (installé avec "npm install express")
const express = require('express')

// On crée l'application Express : c'est elle qui reçoit les requêtes HTTP
const app = express()

// Le port sur lequel le serveur écoute (http://localhost:3000)
const PORT = 3000

// ---------------------------------------------------------------------
//  Données
//  Les données sont stockées dans des tableaux JavaScript (pas de base
//  de données pour l'instant). Chaque élément est un objet.
// ---------------------------------------------------------------------

// Liste des réalisateurs : un identifiant, un nom et un pays
const realisateurs = [
    { id: 1, nom: 'Christopher Nolan', pays: 'royaume-uni' },
    { id: 2, nom: 'Hayao Miyazaki', pays: 'japon' },
    { id: 3, nom: 'Jean-Pierre Jeunet', pays: 'france' },
    { id: 4, nom: 'Bong Joon-ho', pays: 'coree-du-sud' }
]

// Liste des films : la durée est en minutes,
// realisateurId contient l'id du réalisateur du film (lien avec le tableau du dessus)
const films = [
    { id: 1, titre: 'Inception', annee: 2010, genre: 'science-fiction', duree: 148, realisateurId: 1 },
    { id: 2, titre: 'Interstellar', annee: 2014, genre: 'science-fiction', duree: 169, realisateurId: 1 },
    { id: 3, titre: 'The Dark Knight', annee: 2008, genre: 'action', duree: 152, realisateurId: 1 },
    { id: 4, titre: 'Le Voyage de Chihiro', annee: 2001, genre: 'animation', duree: 125, realisateurId: 2 },
    { id: 5, titre: 'Mon voisin Totoro', annee: 1988, genre: 'animation', duree: 86, realisateurId: 2 },
    { id: 6, titre: "Le Fabuleux Destin d'Amélie Poulain", annee: 2001, genre: 'comedie', duree: 122, realisateurId: 3 },
    { id: 7, titre: 'Parasite', annee: 2019, genre: 'thriller', duree: 132, realisateurId: 4 },
    { id: 8, titre: 'Le Château ambulant', annee: 2004, genre: 'animation', duree: 119, realisateurId: 2 }
]

// ---------------------------------------------------------------------
//  Version 0 — Route d'accueil
// ---------------------------------------------------------------------

// GET / : renvoie un message d'accueil au format JSON
// req = la requête reçue, res = la réponse qu'on renvoie
app.get('/', (req, res) => {
    // res.json() envoie un objet en JSON (code 200 par défaut)
    res.json({ message: "Bienvenue sur l'API Cinéma" })
})

// ---------------------------------------------------------------------
//  Versions 1, 3 et bonus — Liste des films avec filtres facultatifs
//  Exemples : /api/films
//             /api/films?genre=animation
//             /api/films?annee=2001
//             /api/films?genre=animation&dureeMax=120
// ---------------------------------------------------------------------

app.get('/api/films', (req, res) => {
    // req.query contient les paramètres écrits après le "?" dans l'URL.
    // S'ils ne sont pas fournis, leur valeur est undefined.
    const { genre, annee, dureeMax } = req.query

    // On part de la liste complète, puis on applique chaque filtre l'un après l'autre.
    // Ainsi les filtres peuvent être combinés (genre ET annee ET dureeMax).
    let resultat = films

    // Filtre par genre (comparaison exacte du texte)
    if (genre !== undefined) {
        resultat = resultat.filter(f => f.genre === genre)
    }

    // Filtre par année
    if (annee !== undefined) {
        // Les paramètres de l'URL sont toujours du texte : on convertit en nombre
        const anneeNombre = Number(annee)
        // Number('deux-mille') donne NaN (Not a Number) -> erreur 400 (mauvaise requête)
        // On refuse aussi une valeur vide (?annee=) car Number('') vaut 0
        if (annee === '' || isNaN(anneeNombre)) {
            // "return" arrête la fonction : on n'envoie qu'une seule réponse
            return res.status(400).json({ message: "L'année doit être un nombre" })
        }
        resultat = resultat.filter(f => f.annee === anneeNombre)
    }

    // Bonus : filtre par durée maximale (durée inférieure ou égale)
    if (dureeMax !== undefined) {
        const dureeNombre = Number(dureeMax)
        if (dureeMax === '' || isNaN(dureeNombre)) {
            return res.status(400).json({ message: 'La durée doit être un nombre' })
        }
        resultat = resultat.filter(f => f.duree <= dureeNombre)
    }

    // Si aucun film ne correspond, filter() renvoie un tableau vide [] (code 200)
    res.json(resultat)
})

// ---------------------------------------------------------------------
//  Version 4 — Statistiques et film au hasard
//
//  ATTENTION À L'ORDRE : ces routes doivent être déclarées AVANT
//  /api/films/:id. Express teste les routes dans l'ordre où elles sont
//  écrites : sinon "nombre", "aleatoire" et "plus-long" seraient pris
//  pour un :id, et on obtiendrait l'erreur 400 "L'identifiant doit être un nombre".
// ---------------------------------------------------------------------

// GET /api/films/nombre : nombre total de films
app.get('/api/films/nombre', (req, res) => {
    // .length donne le nombre d'éléments du tableau
    res.json({ total: films.length })
})

// GET /api/films/aleatoire : un film choisi au hasard
app.get('/api/films/aleatoire', (req, res) => {
    // Math.random() donne un nombre entre 0 (inclus) et 1 (exclu).
    // Multiplié par la longueur puis arrondi vers le bas (Math.floor),
    // on obtient un index valide entre 0 et films.length - 1.
    const index = Math.floor(Math.random() * films.length)
    res.json(films[index])
})

// GET /api/films/plus-long : le film qui a la plus grande durée
app.get('/api/films/plus-long', (req, res) => {
    // On suppose que le premier film est le plus long...
    let plusLong = films[0]
    // ...puis on parcourt tous les films : si on en trouve un plus long, on le garde
    for (const film of films) {
        if (film.duree > plusLong.duree) {
            plusLong = film
        }
    }
    res.json(plusLong)
})

// ---------------------------------------------------------------------
//  Version 2 — Détail d'un film
//  Exemple : /api/films/1
// ---------------------------------------------------------------------

app.get('/api/films/:id', (req, res) => {
    // ":id" dans la route est un paramètre : sa valeur est dans req.params.id (en texte)
    const id = Number(req.params.id)

    // Si l'id n'est pas un nombre (ex : /api/films/inception) -> 400
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    // find() renvoie le premier film dont l'id correspond, ou undefined s'il n'y en a pas
    const film = films.find(f => f.id === id)

    // Aucun film trouvé (ex : /api/films/42) -> 404 (ressource introuvable)
    if (!film) {
        return res.status(404).json({ message: 'Film introuvable' })
    }

    // Film trouvé -> on le renvoie (code 200)
    res.json(film)
})

// ---------------------------------------------------------------------
//  Version 5 (+ bonus) — Les réalisateurs
// ---------------------------------------------------------------------

// GET /api/realisateurs : liste des réalisateurs
// Bonus : filtre facultatif par pays, ex : /api/realisateurs?pays=japon
app.get('/api/realisateurs', (req, res) => {
    const { pays } = req.query
    // Si le paramètre pays est fourni, on ne garde que les réalisateurs de ce pays
    if (pays !== undefined) {
        return res.json(realisateurs.filter(r => r.pays === pays))
    }
    // Sinon on renvoie la liste complète
    res.json(realisateurs)
})

// GET /api/realisateurs/:id : détail d'un réalisateur
app.get('/api/realisateurs/:id', (req, res) => {
    const id = Number(req.params.id)

    // Id non numérique (ex : /api/realisateurs/nolan) -> 400
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    const realisateur = realisateurs.find(r => r.id === id)

    // Réalisateur inexistant (ex : /api/realisateurs/9) -> 404
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }

    res.json(realisateur)
})

// GET /api/realisateurs/:id/films : films d'un réalisateur
app.get('/api/realisateurs/:id/films', (req, res) => {
    const id = Number(req.params.id)

    // Mêmes vérifications que pour le détail d'un réalisateur
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }

    const realisateur = realisateurs.find(r => r.id === id)
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }

    // On garde uniquement les films dont realisateurId correspond à l'id demandé
    res.json(films.filter(f => f.realisateurId === id))
})

// ---------------------------------------------------------------------
//  Démarrage du serveur
// ---------------------------------------------------------------------

// Le serveur se met à écouter les requêtes sur le port 3000
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`)
})
