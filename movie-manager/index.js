const express = require('express');
const mongoose = require('mongoose');
const filmsRouter = require('./routes/films');

const app = express();

app.use(express.json());

mongoose.connect('mongodb://localhost:27018/movies')
.then(() => {
    console.log('MongoDB connecté');
})
.catch((err) => {
    console.log('Erreur MongoDB :', err);
});

app.use('/films', filmsRouter);

app.listen(3001, () => {
    console.log('movie-manager sur :3001');
});