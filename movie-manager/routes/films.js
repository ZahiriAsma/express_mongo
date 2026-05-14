const express = require('express');
const router = express.Router();
const Film = require('../models/Film');


// Ajouter un film
router.post('/', async (req, res) => {
    try {
        const film = new Film(req.body);
        await film.save();

        res.status(201).json(film);
    } catch (err) {
        res.status(400).json({
            erreur: err.message
        });
    }
});


// Liste des films
router.get('/', async (req, res) => {
    try {
        const films = await Film.find();
        res.json(films);
    } catch (err) {
        res.status(500).json({
            erreur: err.message
        });
    }
});


// Détail d’un film par codefilm
router.get('/:codefilm', async (req, res) => {
    try {
        const film = await Film.findOne({
            codefilm: req.params.codefilm
        });

        if (!film) {
            return res.status(404).json({
                message: 'Film non trouvé'
            });
        }

        res.json(film);

    } catch (err) {
        res.status(500).json({
            erreur: err.message
        });
    }
});


// Modifier un film
router.put('/:codefilm', async (req, res) => {
    try {
        const film = await Film.findOneAndUpdate(
            { codefilm: req.params.codefilm },
            req.body,
            { new: true }
        );

        if (!film) {
            return res.status(404).json({
                message: 'Film non trouvé'
            });
        }

        res.json(film);

    } catch (err) {
        res.status(400).json({
            erreur: err.message
        });
    }
});


// Supprimer un film
router.delete('/:codefilm', async (req, res) => {
    try {
        const film = await Film.findOneAndDelete({
            codefilm: req.params.codefilm
        });

        if (!film) {
            return res.status(404).json({
                message: 'Film non trouvé'
            });
        }

        res.json({
            message: 'Film supprimé'
        });

    } catch (err) {
        res.status(500).json({
            erreur: err.message
        });
    }
});

module.exports = router;