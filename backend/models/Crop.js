const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameTE: { type: String }, // Telugu name
  season: { type: String, enum: ['kharif', 'rabi', 'zaid', 'perennial'], required: true },
  soilTypes: [String],
  waterRequirement: { type: String, enum: ['low', 'medium', 'high'] },
  duration: { type: String }, // e.g., "90-120 days"
  states: [String], // suitable states
  description: String,
  descriptionTE: String,
  pestManagement: [{
    pest: String,
    pestTE: String,
    solution: String,
    solutionTE: String
  }],
  fertilizers: [{
    stage: String,
    stageTE: String,
    fertilizer: String,
    fertilizerTE: String,
    quantity: String
  }],
  avgYield: String,
  marketPrice: String
});

module.exports = mongoose.model('Crop', cropSchema);
