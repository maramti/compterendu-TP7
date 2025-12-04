const mongoose = require('mongoose');

const livreSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
    trim: true
  },
  auteur: {
    type: String,
    required: true,
    trim: true
  },
  date_publication: {
    type: Date,
    required: true
  },
  genre: {
    type: String,
    required: true
  },
  disponible: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Livre = mongoose.model('Livre', livreSchema);
module.exports = Livre;