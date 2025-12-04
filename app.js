const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require('./database');
const Livre = require('./Models/Livre');

// Connexion à la base
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());



// GET - Tous les livres
app.get('/livres', async (req, res) => {
  try {
    const livres = await Livre.find();
    res.json({
      success: true,
      count: livres.length,
      data: livres
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des livres',
      error: error.message
    });
  }
});

// GET - Un livre par ID
app.get('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id);
    if (!livre) {
      return res.status(404).json({
        success: false,
        message: 'Livre non trouvé'
      });
    }
    res.json({
      success: true,
      data: livre
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du livre',
      error: error.message
    });
  }
});

// POST - Créer un livre
app.post('/livres', async (req, res) => {
  try {
    const livre = new Livre(req.body);
    await livre.save();
    res.status(201).json({
      success: true,
      message: 'Livre créé avec succès',
      data: livre
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du livre',
      error: error.message
    });
  }
});

// PUT - Mettre à jour un livre
app.put('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!livre) {
      return res.status(404).json({
        success: false,
        message: 'Livre non trouvé'
      });
    }
    res.json({
      success: true,
      message: 'Livre mis à jour avec succès',
      data: livre
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du livre',
      error: error.message
    });
  }
});

// DELETE - Supprimer un livre
app.delete('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) {
      return res.status(404).json({
        success: false,
        message: 'Livre non trouvé'
      });
    }
    res.json({
      success: true,
      message: 'Livre supprimé avec succès',
      data: livre
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du livre',
      error: error.message
    });
  }
});

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: 'API Bibliothèque MongoDB',
    endpoints: {
      'GET /livres': 'Tous les livres',
      'GET /livres/:id': 'Un livre par ID',
      'POST /livres': 'Créer un livre',
      'PUT /livres/:id': 'Mettre à jour un livre',
      'DELETE /livres/:id': 'Supprimer un livre'
    }
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(` Serveur démarré sur http://localhost:${PORT}`);
});