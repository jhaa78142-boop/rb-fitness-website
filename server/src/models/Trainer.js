const mongoose = require('mongoose');

const TrainerSchema = new mongoose.Schema({
  name: String,
  role: String,
  bio: String,
  photoUrl: String,
  specialties: [String]
});

module.exports = mongoose.model('Trainer', TrainerSchema);
