const express = require('express');

const app = express();

app.set('view engine', 'ejs');

app.get('/', async (req, res) => {

  const response = await fetch('http://localhost:8000/movies/films', {
    headers: {
      authorization: 'Bearer secret-cloud-cine'
    }
  });

  const films = await response.json();

  res.render('index', { films });
});

app.listen(3002, () => {
  console.log('movie-viewer sur :3002');
});