/**
 * Seed script — run once to populate crops into MongoDB
 * Usage: node scripts/seed.js
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Crop = require('../models/Crop');
const cropData = require('../data/cropData');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agri_assistant');
    console.log('Connected to MongoDB');

    await Crop.deleteMany({});
    console.log('Cleared existing crops');

    const inserted = await Crop.insertMany(cropData);
    console.log(`✅ Inserted ${inserted.length} crops`);

    await mongoose.disconnect();
    console.log('Done!');
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
