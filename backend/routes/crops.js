const express = require('express');
const router = express.Router();
const cropData = require('../data/cropData');

// GET /api/crops - List all crops
router.get('/', (req, res) => {
  const { season, soil, lang = 'en' } = req.query;
  let crops = cropData;
  
  if (season) crops = crops.filter(c => c.season === season.toLowerCase());
  if (soil) crops = crops.filter(c => c.soilTypes.some(s => s.toLowerCase().includes(soil.toLowerCase())));
  
  res.json({ count: crops.length, crops: crops.map(c => ({
    name: c.name,
    nameTE: c.nameTE,
    season: c.season,
    duration: c.duration,
    waterRequirement: c.waterRequirement,
    avgYield: c.avgYield,
    marketPrice: c.marketPrice
  }))});
});

// GET /api/crops/:name - Get crop details
router.get('/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const crop = cropData.find(c => 
    c.name.toLowerCase().includes(name) || 
    (c.nameTE && c.nameTE.includes(req.params.name))
  );
  
  if (!crop) return res.status(404).json({ error: 'Crop not found' });
  res.json(crop);
});

module.exports = router;
