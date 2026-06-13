const express = require('express');
const router = express.Router();
const cropData = require('../data/cropData');

// POST /api/calculator/yield
router.post('/yield', (req, res) => {
  const { cropName, landSize, landUnit = 'acres', irrigationType = 'canal', soilQuality = 'medium' } = req.body;

  if (!cropName || !landSize) {
    return res.status(400).json({ error: 'cropName and landSize are required' });
  }

  const crop = cropData.find(c =>
    c.name.toLowerCase().includes(cropName.toLowerCase()) ||
    (c.nameTE && c.nameTE.includes(cropName))
  );

  if (!crop) {
    return res.status(404).json({ error: `Crop "${cropName}" not found` });
  }

  // Convert land to acres
  let acres = parseFloat(landSize);
  if (landUnit === 'hectares') acres = acres * 2.471;
  if (landUnit === 'guntas') acres = acres / 40;
  if (landUnit === 'cents') acres = acres / 100;

  // Parse yield range
  const yieldMatch = crop.avgYield.match(/([\d.]+)[–-]([\d.]+)/);
  if (!yieldMatch) return res.status(400).json({ error: 'Could not parse yield data' });

  let minYield = parseFloat(yieldMatch[1]);
  let maxYield = parseFloat(yieldMatch[2]);

  // Adjust for soil quality
  const soilMultiplier = { poor: 0.65, medium: 0.85, good: 1.0, excellent: 1.15 };
  const sm = soilMultiplier[soilQuality] || 0.85;

  // Adjust for irrigation
  const irrigationMultiplier = { rainfed: 0.70, canal: 1.0, drip: 1.15, borewell: 0.90 };
  const im = irrigationMultiplier[irrigationType] || 1.0;

  minYield = minYield * sm * im;
  maxYield = maxYield * sm * im;

  // Total yield
  const minTotal = (minYield * acres).toFixed(1);
  const maxTotal = (maxYield * acres).toFixed(1);
  const avgTotal = (((minYield + maxYield) / 2) * acres).toFixed(1);

  // Parse price range
  const priceMatch = crop.marketPrice.match(/₹([\d,]+)(?:[–-]([\d,]+))?/);
  let minPrice = 0, maxPrice = 0;
  if (priceMatch) {
    minPrice = parseFloat(priceMatch[1].replace(/,/g, ''));
    maxPrice = priceMatch[2] ? parseFloat(priceMatch[2].replace(/,/g, '')) : minPrice;
  }

  // Revenue estimate
  const minRevenue = (minTotal * minPrice).toFixed(0);
  const maxRevenue = (maxTotal * maxPrice).toFixed(0);
  const avgRevenue = (avgTotal * ((minPrice + maxPrice) / 2)).toFixed(0);

  // Cost estimate (rough)
  const costPerAcre = estimateCost(crop);
  const totalCost = (costPerAcre * acres).toFixed(0);
  const minProfit = (minRevenue - totalCost).toFixed(0);
  const maxProfit = (maxRevenue - totalCost).toFixed(0);

  res.json({
    crop: { name: crop.name, nameTE: crop.nameTE, season: crop.season, duration: crop.duration },
    input: { landSize: acres.toFixed(2), landUnit: 'acres', irrigationType, soilQuality },
    yield: {
      perAcre: `${minYield.toFixed(1)}–${maxYield.toFixed(1)} quintals`,
      total: `${minTotal}–${maxTotal} quintals`,
      average: `${avgTotal} quintals`
    },
    revenue: {
      pricePerQuintal: crop.marketPrice,
      minimum: `₹${Number(minRevenue).toLocaleString('en-IN')}`,
      maximum: `₹${Number(maxRevenue).toLocaleString('en-IN')}`,
      average: `₹${Number(avgRevenue).toLocaleString('en-IN')}`
    },
    cost: {
      perAcre: `₹${costPerAcre.toLocaleString('en-IN')}`,
      total: `₹${Number(totalCost).toLocaleString('en-IN')}`,
      breakdown: getCostBreakdown(crop, acres)
    },
    profit: {
      minimum: `₹${Number(minProfit).toLocaleString('en-IN')}`,
      maximum: `₹${Number(maxProfit).toLocaleString('en-IN')}`,
      isProfit: parseInt(minProfit) > 0
    },
    tips: getProfitTips(crop, soilQuality, irrigationType)
  });
});

function estimateCost(crop) {
  const baseCosts = {
    'Rice (Paddy)': 18000, 'Cotton': 22000, 'Groundnut': 16000,
    'Tomato': 35000, 'Chilli': 28000, 'Maize (Corn)': 14000,
    'Soybean': 12000, 'Sunflower': 13000, 'Onion': 30000,
    'Turmeric': 40000, 'Banana': 45000, 'Sugarcane': 35000,
    'Okra (Bhindi)': 20000, 'Sorghum (Jowar)': 10000, 'Mango': 25000
  };
  return baseCosts[crop.name] || 15000;
}

function getCostBreakdown(crop, acres) {
  const total = estimateCost(crop);
  return [
    { item: 'Seeds / Planting material', amount: `₹${Math.round(total * 0.15 * acres).toLocaleString('en-IN')}` },
    { item: 'Fertilizers', amount: `₹${Math.round(total * 0.25 * acres).toLocaleString('en-IN')}` },
    { item: 'Pesticides', amount: `₹${Math.round(total * 0.15 * acres).toLocaleString('en-IN')}` },
    { item: 'Labour', amount: `₹${Math.round(total * 0.30 * acres).toLocaleString('en-IN')}` },
    { item: 'Irrigation', amount: `₹${Math.round(total * 0.10 * acres).toLocaleString('en-IN')}` },
    { item: 'Miscellaneous', amount: `₹${Math.round(total * 0.05 * acres).toLocaleString('en-IN')}` },
  ];
}

function getProfitTips(crop, soilQuality, irrigationType) {
  const tips = [];
  if (soilQuality === 'poor') tips.push('💡 Add FYM/compost to improve soil quality and increase yield by 20-30%');
  if (irrigationType === 'rainfed') tips.push('💧 Switching to drip irrigation can boost yield by 15% and save 40% water');
  tips.push(`📅 ${crop.name} takes ${crop.duration} — plan your harvest schedule accordingly`);
  tips.push(`🏪 Sell at APMC market or through eNAM portal for best prices`);
  if (crop.season === 'kharif') tips.push('🌧️ Kharif crop — time your sowing with first monsoon rains for best yield');
  return tips;
}

// GET /api/calculator/crops - list all calculable crops
router.get('/crops', (req, res) => {
  res.json(cropData.map(c => ({ name: c.name, nameTE: c.nameTE, season: c.season })));
});

module.exports = router;
