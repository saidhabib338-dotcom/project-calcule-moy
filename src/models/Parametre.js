// Modèle Mongoose - Paramètres d'accès académiques (Contrôle Semestres Étudiant & Enseignant)
const mongoose = require('mongoose');

const parametreSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    default: 'access_config'
  },
  etudiantVoirS1: { type: Boolean, default: true },
  etudiantVoirS2: { type: Boolean, default: true },
  etudiantVoirAnnuel: { type: Boolean, default: true },
  profSaisieS1: { type: Boolean, default: true },
  profSaisieS2: { type: Boolean, default: true }
}, {
  timestamps: true,
  collection: 'parametres'
});

module.exports = mongoose.model('Parametre', parametreSchema);
