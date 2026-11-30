const express = require('express')

const app = express()
const PORT = 3000

app.get('/', (req, res) => {
    res.json({ message: "Bienvenue sur l'API Cinéma" })
})

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`)
})
