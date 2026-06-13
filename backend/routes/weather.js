const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');

const OWM_KEY = process.env.OPENWEATHER_API_KEY || '';

// ── helpers ──────────────────────────────────────────────────────────────────
function seasonalAdvisory() {
  const month = new Date().getMonth() + 1;
  if (month >= 6 && month <= 9) return {
    season: 'Kharif (Monsoon)', seasonTE: 'ఖరీఫ్ (వర్షాకాలం)',
    month: new Date().toLocaleString('default', { month: 'long' }),
    crops: ['Rice', 'Cotton', 'Groundnut', 'Maize', 'Chilli', 'Soybean', 'Okra', 'Turmeric'],
    cropsTE: ['వరి', 'పత్తి', 'వేరుశనగ', 'మొక్కజొన్న', 'మిర్చి', 'సోయా బీన్', 'బెండకాయ', 'పసుపు'],
    tips: [
      'Good time for Kharif sowing (June-July)',
      'Ensure field drainage to prevent waterlogging',
      'Watch out for fungal diseases in humid conditions',
      'Apply fertilizers after rain to avoid runoff',
      'Monitor for Brown Plant Hopper in rice fields'
    ],
    tipsTE: [
      'ఖరీఫ్ విత్తడానికి మంచి సమయం (జూన్-జూలై)',
      'నీరు నిల్వ ఉండకుండా పారుదల నిర్ధారించుకోండి',
      'తేమగా ఉన్నప్పుడు శిలీంద్ర వ్యాధులు జాగ్రత్త',
      'వర్షం తర్వాత ఎరువులు వేయండి',
      'వరి పొలాల్లో గోధుమ రంగు హాపర్ పర్యవేక్షించండి'
    ],
    rainfall: 'Monsoon season — expect 100–300 mm/month',
    icon: '🌧️'
  };
  if (month >= 10 || month <= 2) return {
    season: 'Rabi (Winter)', seasonTE: 'రబీ (శీతాకాలం)',
    month: new Date().toLocaleString('default', { month: 'long' }),
    crops: ['Wheat', 'Tomato', 'Potato', 'Onion', 'Mustard', 'Sunflower'],
    cropsTE: ['గోధుమ', 'టమాటా', 'బంగాళాదుంప', 'ఉల్లిపాయ', 'ఆవాలు', 'పొద్దుతిరుగుడు'],
    tips: [
      'Ideal for Rabi crop sowing (Oct–Nov)',
      'Irrigation required every 15–20 days',
      'Watch for frost in December–January',
      'Apply potassium to improve cold tolerance',
      'Harvest before April to avoid summer heat'
    ],
    tipsTE: [
      'రబీ పంట విత్తడానికి అనువైన సమయం (అక్టో–నవం)',
      'ప్రతి 15–20 రోజులకు నీరు పోయండి',
      'డిసెంబర్–జనవరిలో మంచు జాగ్రత్త',
      'శీతల సహనానికి పొటాషియం వేయండి',
      'వేసవి వేడి రాకముందే ఏప్రిల్ లో కోతకు సిద్ధం చేయండి'
    ],
    rainfall: 'Low rainfall — irrigation required',
    icon: '❄️'
  };
  return {
    season: 'Zaid (Summer)', seasonTE: 'జాయిద్ (వేసవి)',
    month: new Date().toLocaleString('default', { month: 'long' }),
    crops: ['Watermelon', 'Cucumber', 'Bitter Gourd', 'Sunflower', 'Mung Bean'],
    cropsTE: ['తర్బూజ', 'దోసకాయ', 'కాకరకాయ', 'పొద్దుతిరుగుడు', 'పెసలు'],
    tips: [
      'Use drip irrigation to conserve water',
      'Mulching essential to retain soil moisture',
      'Irrigate in early morning or evening only',
      'Watch for heat stress — shade nets can help',
      'Short duration crops only (60–90 days)'
    ],
    tipsTE: [
      'నీరు ఆదా కోసం డ్రిప్ ఇరిగేషన్ వాడండి',
      'నేల తేమ నిలుపుకోవడానికి మల్చింగ్ చేయండి',
      'ఉదయమే లేదా సాయంత్రమే నీరు పోయండి',
      'వేడి ఒత్తిడికి షేడ్ నెట్లు ఉపయోగించండి',
      'తక్కువ వ్యవధి పంటలు మాత్రమే (60–90 రోజులు)'
    ],
    rainfall: 'Dry season — heavy irrigation needed',
    icon: '☀️'
  };
}

// GET /api/weather/advisory
router.get('/advisory', (req, res) => {
  res.json(seasonalAdvisory());
});

// GET /api/weather/current?city=Chittoor
router.get('/current', async (req, res) => {
  const city = req.query.city || 'Chittoor';
  const lat  = req.query.lat;
  const lon  = req.query.lon;

  if (!OWM_KEY) {
    // Return mock data when no API key
    return res.json({
      city,
      temp: 32,
      feels_like: 36,
      humidity: 68,
      description: 'Partly cloudy',
      wind_speed: 12,
      rain_chance: 40,
      icon: '⛅',
      farming_advice: 'Good conditions for field work. Avoid fertilizer application if rain expected within 24 hours.',
      farming_adviceTE: 'పొలం పనులకు మంచి పరిస్థితులు. 24 గంటల్లో వర్షం వస్తే ఎరువులు వేయవద్దు.',
      mock: true
    });
  }

  try {
    const query = lat && lon
      ? `lat=${lat}&lon=${lon}`
      : `q=${encodeURIComponent(city)}`;
    const url = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${OWM_KEY}&units=metric`;
    const data = await fetch(url).then(r => r.json());

    if (data.cod !== 200 && data.cod !== '200') {
      return res.status(400).json({ error: data.message });
    }

    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const wind = Math.round(data.wind.speed * 3.6); // m/s → km/h
    const desc = data.weather[0].description;
    const rain = data.rain?.['1h'] || 0;

    // Farming advice based on conditions
    let advice = '', adviceTE = '';
    if (temp > 38) {
      advice = '🌡️ Very hot! Irrigate in early morning only. Avoid spraying pesticides.';
      adviceTE = '🌡️ చాలా వేడిగా ఉంది! ఉదయమే నీరు పోయండి. పురుగుమందులు చల్లవద్దు.';
    } else if (rain > 0 || desc.includes('rain')) {
      advice = '🌧️ Rain detected! Skip irrigation. Wait 24hrs before fertilizer application.';
      adviceTE = '🌧️ వర్షం వస్తోంది! నీరు పోయవద్దు. ఎరువులు 24 గంటల తర్వాత వేయండి.';
    } else if (humidity > 80) {
      advice = '💧 High humidity! Watch for fungal diseases. Ensure proper field drainage.';
      adviceTE = '💧 అధిక తేమ! శిలీంద్ర వ్యాధులు జాగ్రత్త. పారుదల నిర్ధారించుకోండి.';
    } else if (temp >= 25 && temp <= 35 && humidity >= 50 && humidity <= 70) {
      advice = '✅ Ideal farming conditions! Good time for sowing, spraying and field work.';
      adviceTE = '✅ అనువైన వ్యవసాయ పరిస్థితులు! విత్తడం, పిచికారీ, పొలం పనులకు మంచి సమయం.';
    } else {
      advice = '⚡ Monitor conditions. Irrigate as needed based on crop stage.';
      adviceTE = '⚡ పరిస్థితులు పర్యవేక్షించండి. పంట దశ ఆధారంగా నీరు పోయండి.';
    }

    res.json({
      city: data.name,
      temp,
      feels_like: Math.round(data.main.feels_like),
      humidity,
      description: desc,
      wind_speed: wind,
      rain_mm: rain,
      icon: getWeatherIcon(data.weather[0].id),
      farming_advice: advice,
      farming_adviceTE: adviceTE,
      mock: false
    });
  } catch (err) {
    res.status(500).json({ error: 'Weather fetch failed', message: err.message });
  }
});

function getWeatherIcon(code) {
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 400) return '🌦️';
  if (code >= 500 && code < 600) return '🌧️';
  if (code >= 600 && code < 700) return '❄️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800) return '☀️';
  if (code > 800) return '⛅';
  return '🌤️';
}

module.exports = router;
