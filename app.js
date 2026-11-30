const express = require('express')

const app = express()
const PORT = 3000

const realisateurs = [
    { id: 1, nom: 'Christopher Nolan', pays: 'royaume-uni' },
    { id: 2, nom: 'Hayao Miyazaki', pays: 'japon' },
    { id: 3, nom: 'Jean-Pierre Jeunet', pays: 'france' },
    { id: 4, nom: 'Bong Joon-ho', pays: 'coree-du-sud' }
]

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

app.get('/', (req, res) => {
    res.json({ message: "Bienvenue sur l'API Cinéma" })
})

// Liste des films (filtres facultatifs : genre, annee, dureeMax)
app.get('/api/films', (req, res) => {
    const { genre, annee, dureeMax } = req.query
    let resultat = films

    if (genre !== undefined) {
        resultat = resultat.filter(f => f.genre === genre)
    }

    if (annee !== undefined) {
        const anneeNombre = Number(annee)
        if (annee === '' || isNaN(anneeNombre)) {
            return res.status(400).json({ message: "L'année doit être un nombre" })
        }
        resultat = resultat.filter(f => f.annee === anneeNombre)
    }

    if (dureeMax !== undefined) {
        const dureeNombre = Number(dureeMax)
        if (dureeMax === '' || isNaN(dureeNombre)) {
            return res.status(400).json({ message: 'La durée doit être un nombre' })
        }
        resultat = resultat.filter(f => f.duree <= dureeNombre)
    }

    res.json(resultat)
})

// Attention : ces routes doivent être placées AVANT /api/films/:id,
// sinon "nombre", "aleatoire" et "plus-long" seraient pris pour un identifiant.

// Nombre total de films
app.get('/api/films/nombre', (req, res) => {
    res.json({ total: films.length })
})

// Film au hasard
app.get('/api/films/aleatoire', (req, res) => {
    const index = Math.floor(Math.random() * films.length)
    res.json(films[index])
})

// Film le plus long
app.get('/api/films/plus-long', (req, res) => {
    let plusLong = films[0]
    for (const film of films) {
        if (film.duree > plusLong.duree) {
            plusLong = film
        }
    }
    res.json(plusLong)
})

// Détail d'un film
app.get('/api/films/:id', (req, res) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }
    const film = films.find(f => f.id === id)
    if (!film) {
        return res.status(404).json({ message: 'Film introuvable' })
    }
    res.json(film)
})

// Liste des réalisateurs (filtre facultatif : pays)
app.get('/api/realisateurs', (req, res) => {
    const { pays } = req.query
    if (pays !== undefined) {
        return res.json(realisateurs.filter(r => r.pays === pays))
    }
    res.json(realisateurs)
})

// Détail d'un réalisateur
app.get('/api/realisateurs/:id', (req, res) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }
    const realisateur = realisateurs.find(r => r.id === id)
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }
    res.json(realisateur)
})

// Films d'un réalisateur
app.get('/api/realisateurs/:id/films', (req, res) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" })
    }
    const realisateur = realisateurs.find(r => r.id === id)
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' })
    }
    res.json(films.filter(f => f.realisateurId === id))
})

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`)
})
