const mongoose = require('mongoose');

const FilmSchema = new mongoose.Schema({
  codefilm:        { type: String, required: true, unique: true },
  titre:           { type: String, required: true },
  datepublication: { type: Date },
  url:             { type: String },
  miniature:       { type: String }
});

module.exports = mongoose.model('Film', FilmSchema);