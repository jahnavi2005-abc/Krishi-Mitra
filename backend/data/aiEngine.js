const cropData = require('../data/cropData');

// ─── Intent Detection ────────────────────────────────────────────────────────

function detectLanguage(text) {
  return /[\u0C00-\u0C7F]/.test(text) ? 'te' : 'en';
}

function detectIntent(text) {
  const t = text.toLowerCase();

  // ── 1. Crop recommendation (must check BEFORE soil, since queries overlap) ──
  if (/which crop|what crop|best crop|suggest crop|recommend crop|what (should i|to) (grow|plant|sow)|suitable crop|crop for|పంట ఏ|ఏ పంట|పంట వేయాలి|పంట సూచించండి|ఏమి పండించాలి/.test(t)) return 'cropRecommendation';

  // ── 2. Pest / disease ────────────────────────────────────────────────────────
  if (/pest|disease|insect|bug|worm|borer|aphid|mite|whitefly|fungus|spray|leaf curl|yellowing|wilting|attack|నివారణ|పురుగు|రోగం|వ్యాధి|తెగులు|క్రిమి|చీడ/.test(t)) return 'pestManagement';

  // ── 3. Fertilizer ────────────────────────────────────────────────────────────
  if (/fertilizer|fertiliser|manure|urea|dap|npk|nutrient|compost|organic|dose|how much (fertilizer|manure)|ఎరువు|యూరియా|కంపోస్ట్|పోషకాలు/.test(t)) return 'fertilizer';

  // ── 4. Market price ──────────────────────────────────────────────────────────
  if (/price|msp|market rate|market price|sell|earnings|how much (does|is)|worth|ధర|మార్కెట్|అమ్మకం|రేటు/.test(t)) return 'marketPrice';

  // ── 5. Irrigation / water ────────────────────────────────────────────────────
  if (/irrigation|drip|sprinkler|how (much water|to water|to irrigate)|watering schedule|నీటిపారుదల|డ్రిప్|నీరు ఎంత|నీరు పెట్టడం/.test(t)) return 'irrigation';

  // ── 6. Weather ───────────────────────────────────────────────────────────────
  if (/weather|rain|temperature|humidity|climate|forecast|monsoon|drought|flood|వాతావరణం|వర్షం|ఉష్ణోగ్రత/.test(t)) return 'weather';

  // ── 7. Soil ──────────────────────────────────────────────────────────────────
  if (/\bsoil\b|soil type|ph level|black soil|red soil|alluvial|loam|నేల రకం|భూమి|మట్టి/.test(t)) return 'soilInfo';

  // ── 8. Season ────────────────────────────────────────────────────────────────
  if (/kharif|rabi|zaid|season|ఖరీఫ్|రబీ|సీజన్/.test(t)) return 'season';

  // ── 9. Greeting ──────────────────────────────────────────────────────────────
  if (/^(hello|hi|hey|namaste|good (morning|afternoon|evening))|నమస్కారం|హలో/.test(t)) return 'greeting';

  // ── 10. Help ─────────────────────────────────────────────────────────────────
  if (/\bhelp\b|what can you|options|features|menu|సహాయం/.test(t)) return 'help';

  // ── 11. If crop name found, give crop info ───────────────────────────────────
  if (extractCropName(text)) return 'cropInfo';

  return 'general';
}

function extractCropName(text) {
  const lower = text.toLowerCase();
  for (const crop of cropData) {
    const names = [crop.name.toLowerCase()];
    // Also match short names e.g. "rice" for "Rice (Paddy)", "maize" for "Maize (Corn)"
    const short = crop.name.toLowerCase().split(' ')[0].replace(/[()]/g, '');
    names.push(short);
    if (crop.nameTE) names.push(crop.nameTE);
    if (names.some(n => lower.includes(n) || text.includes(n))) return crop;
  }
  return null;
}

function extractSeason(text) {
  const t = text.toLowerCase();
  if (/kharif|ఖరీఫ్|monsoon|rainy/.test(t)) return 'kharif';
  if (/rabi|రబీ|winter/.test(t)) return 'rabi';
  if (/zaid|జాయిద్|summer/.test(t)) return 'zaid';
  return null;
}

function extractSoilType(text) {
  const t = text.toLowerCase();
  if (/black|నల్ల/.test(t)) return 'black cotton soil';
  if (/red|ఎర్ర/.test(t)) return 'red loamy';
  if (/sandy|ఇసుక/.test(t)) return 'sandy loam';
  if (/clay|బంకమట్టి/.test(t)) return 'clay';
  if (/alluvial|ఒండ్రు/.test(t)) return 'alluvial';
  if (/loam|లోమ్/.test(t)) return 'loamy';
  return null;
}

// ─── Response Generators ─────────────────────────────────────────────────────

function generateGreeting(lang) {
  if (lang === 'te') return `నమస్కారం! 🌱 నేను మీ వ్యవసాయ సహాయకుడిని.\n\nనేను మీకు ఇవి సహాయం చేయగలను:\n• 🌾 **పంట ఎంపిక** - ఏ పంట వేయాలి\n• 🐛 **పురుగుల నివారణ** - తెగుళ్ళు మరియు వ్యాధులు\n• 💊 **ఎరువుల సలహా** - ఎంత ఎరువు వేయాలి\n• 🌤️ **వాతావరణ సూచనలు** - వర్షం మరియు నీటిపారుదల\n• 💰 **మార్కెట్ ధరలు** - MSP మరియు ధరలు\n\nమీ ప్రశ్న అడగండి!`;
  return `Namaste! 🌱 I'm your AI Agricultural Assistant.\n\nI can help you with:\n• 🌾 **Crop Selection** - Which crop to grow\n• 🐛 **Pest Management** - Diseases & insects\n• 💊 **Fertilizer Advice** - What and how much to apply\n• 🌤️ **Weather Guidance** - Rain & irrigation tips\n• 💰 **Market Prices** - MSP and market rates\n\nAsk me anything about farming!`;
}

function generateHelp(lang) {
  if (lang === 'te') return `**నేను సహాయం చేయగలిగే అంశాలు:**\n\n1. 🌾 పంట ఎంపిక - "నల్ల నేలకు ఏ పంట వేయాలి?"\n2. 🐛 పురుగుల నివారణ - "వరి పురుగులకు ఏమి చేయాలి?"\n3. 💊 ఎరువుల వివరాలు - "పత్తికి ఎంత ఎరువు వేయాలి?"\n4. 💰 మార్కెట్ ధరలు - "వరి ధర ఎంత?"\n5. 🌤️ నీటిపారుదల - "మొక్కజొన్నకు నీరు ఎంత?"\n\nఏదైనా పంట పేరు అడగండి!`;
  return `**Topics I can help with:**\n\n1. 🌾 Crop selection - "Which crop for black soil?"\n2. 🐛 Pest management - "Rice pest management"\n3. 💊 Fertilizer schedule - "Cotton fertilizer schedule"\n4. 💰 Market prices - "Groundnut price"\n5. 🌤️ Irrigation - "How much water for maize?"\n\nAsk about any specific crop for detailed info!`;
}

function generateCropRecommendation(text, lang) {
  const season = extractSeason(text);
  const soilType = extractSoilType(text);

  let filtered = [...cropData];
  if (season) filtered = filtered.filter(c => c.season === season || c.season === 'perennial');
  if (soilType) filtered = filtered.filter(c => c.soilTypes.some(s => s.includes(soilType) || soilType.includes(s)));
  if (filtered.length === 0) filtered = cropData.slice(0, 5);

  const top = filtered.slice(0, 4);
  const soilLabel = soilType ? ` (${soilType})` : '';
  const seasonLabel = season ? ` in ${season} season` : '';

  if (lang === 'te') {
    const soilLabelTE = soilType ? ` (${soilType === 'black cotton soil' ? 'నల్ల నేల' : soilType === 'red loamy' ? 'ఎర్ర నేల' : soilType})` : '';
    let resp = `**మీ${soilLabelTE} నేలకు అనువైన పంటలు:**\n\n`;
    top.forEach((c, i) => {
      resp += `**${i+1}. ${c.nameTE || c.name}**\n`;
      resp += `• సీజన్: ${c.season} | వ్యవధి: ${c.duration}\n`;
      resp += `• నీటి అవసరం: ${c.waterRequirement} | దిగుబడి: ${c.avgYield}\n`;
      resp += `• ధర: ${c.marketPrice}\n\n`;
    });
    resp += `💡 ఏదైనా పంట పేరు చెప్పండి — పురుగులు, ఎరువులు అన్ని వివరాలు ఇస్తాను!`;
    return resp;
  }

  let resp = `**Recommended crops${soilLabel}${seasonLabel}:**\n\n`;
  top.forEach((c, i) => {
    resp += `**${i+1}. ${c.name}**${c.nameTE ? ` (${c.nameTE})` : ''}\n`;
    resp += `• Season: ${c.season} | Duration: ${c.duration}\n`;
    resp += `• Water: ${c.waterRequirement} | Yield: ${c.avgYield}\n`;
    resp += `• Price: ${c.marketPrice}\n\n`;
  });
  resp += `💡 Ask about any crop for full details on pests, fertilizers & more!`;
  return resp;
}

function generateCropInfo(crop, lang) {
  if (lang === 'te') {
    return `**${crop.nameTE || crop.name} గురించి సమాచారం:**\n\n📝 ${crop.descriptionTE || crop.description}\n\n📅 సీజన్: ${crop.season}\n⏱️ వ్యవధి: ${crop.duration}\n💧 నీటి అవసరం: ${crop.waterRequirement}\n🌱 అనువైన నేల: ${crop.soilTypes.join(', ')}\n📊 దిగుబడి: ${crop.avgYield}\n💰 ధర: ${crop.marketPrice}\n\nమరిన్ని వివరాల కోసం అడగండి:\n• "${crop.nameTE} పురుగులు"\n• "${crop.nameTE} ఎరువులు"\n• "${crop.nameTE} నీరు"`;
  }
  return `**About ${crop.name}${crop.nameTE ? ` (${crop.nameTE})` : ''}:**\n\n📝 ${crop.description}\n\n📅 Season: ${crop.season}\n⏱️ Duration: ${crop.duration}\n💧 Water: ${crop.waterRequirement}\n🌱 Soils: ${crop.soilTypes.join(', ')}\n📊 Yield: ${crop.avgYield}\n💰 Price: ${crop.marketPrice}\n\nAsk more:\n• "${crop.name} pest management"\n• "${crop.name} fertilizer schedule"\n• "${crop.name} irrigation"`;
}

function generatePestResponse(crop, lang) {
  if (!crop) {
    return lang === 'te'
      ? `పంట పేరు చెప్పండి. ఉదా:\n• "వరి పురుగులు"\n• "పత్తి వ్యాధులు"\n• "టమాటా తెగులు"\n• "మొక్కజొన్న పురుగులు"`
      : `Please mention the crop name. Examples:\n• "Rice pest management"\n• "Cotton diseases"\n• "Tomato problems"\n• "Maize insects"`;
  }
  if (!crop.pestManagement?.length) {
    return lang === 'te' ? `${crop.nameTE || crop.name} పురుగుల సమాచారం అందుబాటులో లేదు.` : `Pest info for ${crop.name} not available yet.`;
  }
  if (lang === 'te') {
    let resp = `**${crop.nameTE || crop.name} — పురుగులు మరియు వ్యాధుల నివారణ:**\n\n`;
    crop.pestManagement.forEach((p, i) => {
      resp += `**${i+1}. ${p.pestTE || p.pest}**\n`;
      resp += `💊 నివారణ: ${p.solutionTE || p.solution}\n\n`;
    });
    resp += `⚠️ రసాయనాలు వాడే ముందు స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.`;
    return resp;
  }
  let resp = `**Pest & Disease Management — ${crop.name}:**\n\n`;
  crop.pestManagement.forEach((p, i) => {
    resp += `**${i+1}. ${p.pest}**\n`;
    resp += `💊 Solution: ${p.solution}\n\n`;
  });
  resp += `⚠️ Consult your local agriculture officer before applying chemicals.`;
  return resp;
}

function generateFertilizerResponse(crop, lang) {
  if (!crop) {
    return lang === 'te'
      ? `పంట పేరు చెప్పండి. ఉదా:\n• "వరికి ఎరువు"\n• "పత్తి ఎరువు వేళ"\n• "మొక్కజొన్న DAP"`
      : `Please mention the crop. Examples:\n• "Fertilizer for rice"\n• "Cotton fertilizer schedule"\n• "Maize DAP dose"`;
  }
  if (lang === 'te') {
    let resp = `**${crop.nameTE || crop.name} — ఎరువుల వేళ:**\n\n`;
    crop.fertilizers.forEach((f, i) => {
      resp += `**${i+1}. ${f.stageTE || f.stage}:**\n`;
      resp += `• ఎరువు: ${f.fertilizerTE || f.fertilizer}\n`;
      resp += `• పరిమాణం: ${f.quantity}\n\n`;
    });
    resp += `💡 చక్కని ఫలితాల కోసం నేల పరీక్ష చేయించుకోండి.`;
    return resp;
  }
  let resp = `**Fertilizer Schedule — ${crop.name}:**\n\n`;
  crop.fertilizers.forEach((f, i) => {
    resp += `**${i+1}. ${f.stage}:**\n`;
    resp += `• Fertilizer: ${f.fertilizer}\n`;
    resp += `• Quantity: ${f.quantity}\n\n`;
  });
  resp += `💡 Get a soil test done for best results. Contact your local KVK.`;
  return resp;
}

function generateMarketPrice(crop, lang) {
  if (!crop) {
    return lang === 'te'
      ? `పంట పేరు చెప్పండి. ఉదా: "వరి ధర", "పత్తి MSP", "వేరుశనగ ధర"`
      : `Please mention the crop. E.g., "Rice price", "Cotton MSP", "Groundnut rate"`;
  }
  if (lang === 'te') return `**${crop.nameTE || crop.name} మార్కెట్ ధర:**\n\n💰 ధర: ${crop.marketPrice}\n📊 దిగుబడి: ${crop.avgYield}\n📅 సీజన్: ${crop.season}\n\n⚠️ ధరలు మారుతుంటాయి. తాజా ధరల కోసం స్థానిక APMC మార్కెట్ సంప్రదించండి.\n🌐 eNAM పోర్టల్: www.enam.gov.in`;
  return `**${crop.name} Market Price:**\n\n💰 Price: ${crop.marketPrice}\n📊 Avg Yield: ${crop.avgYield}\n📅 Season: ${crop.season}\n\n⚠️ Prices vary by region and season. Check your local APMC market.\n🌐 eNAM portal: www.enam.gov.in`;
}

function generateWeatherAdvice(text, lang) {
  const t = text.toLowerCase();
  if (/drought|no rain|కరువు|వర్షం లేదు/.test(t)) {
    return lang === 'te'
      ? `**కరువు పరిస్థితుల్లో వ్యవసాయ చిట్కాలు:**\n\n• 💧 డ్రిప్ ఇరిగేషన్ వాడండి — నీరు 50% ఆదా\n• 🌿 మల్చింగ్ చేయండి — నేల తేమ నిలుపుతుంది\n• 🌱 తక్కువ నీటి పంటలు: జొన్న, వేరుశనగ, మొక్కజొన్న\n• 🪣 వర్షపు నీటి సేకరణ చేయండి\n• 🌅 ఉదయమే లేదా సాయంత్రమే నీరు పోయండి`
      : `**Drought Management Tips:**\n\n• 💧 Use drip irrigation — saves 50% water\n• 🌿 Mulching retains soil moisture\n• 🌱 Drought-tolerant crops: Jowar, Groundnut, Maize\n• 🪣 Harvest rainwater / install farm pond\n• 🌅 Irrigate only in early morning or evening`;
  }
  if (/flood|heavy rain|వరద|భారీ వర్షం/.test(t)) {
    return lang === 'te'
      ? `**వరద నిర్వహణ:**\n\n• 🚰 పొలంలో నీరు త్వరగా తీసివేయండి\n• 🦠 వరద తర్వాత మాంకోజెబ్ చల్లండి — ఫంగస్ నివారణ\n• 🌱 పాడైన మొక్కలు తీసివేయండి\n• 📞 వ్యవసాయ శాఖకు నివేదించండి — పరిహారానికి అర్హులు కావచ్చు`
      : `**Flood Management:**\n\n• 🚰 Ensure proper drainage from fields immediately\n• 🦠 Spray Mancozeb after flooding to prevent fungal diseases\n• 🌱 Remove severely damaged plants\n• 📞 Report to Agriculture dept for compensation`;
  }
  return lang === 'te'
    ? `**వాతావరణ ఆధారిత వ్యవసాయ సూచనలు:**\n\n☀️ వేసవి: మల్చింగ్, డ్రిప్ ఇరిగేషన్\n🌧️ వర్షాకాలం: నీటి నిర్వహణ, ఫంగస్ నివారణ\n❄️ శీతాకాలం: మంచు నుండి పంటను రక్షించండి\n\n📱 తాజా అంచనాల కోసం: IMD Mausam యాప్ వాడండి`
    : `**Weather-Based Farming Advisory:**\n\n☀️ Summer: Mulching + drip irrigation essential\n🌧️ Monsoon: Drainage management, fungal disease watch\n❄️ Winter: Protect crops from frost\n\n📱 For latest forecasts: IMD Mausam app or mausam.imd.gov.in`;
}

function generateIrrigationAdvice(crop, lang) {
  if (!crop) {
    return lang === 'te'
      ? `**నీటిపారుదల సాధారణ సూచనలు:**\n\n• 🌾 వరి: నిరంతరం 5-10 cm నీరు ఉండాలి\n• 🌿 పప్పు దినుసులు: పూత, కాయ దశల్లో నీరు ముఖ్యం\n• 🥬 కూరగాయలు: 3-5 రోజులకు ఒకసారి\n• 🌳 తోటలు: వారానికి ఒకసారి, కానీ లోతుగా\n\nపంట పేరు చెప్పండి, నిర్దిష్ట సలహా ఇస్తాను.`
      : `**General Irrigation Guidelines:**\n\n• 🌾 Rice: Maintain 5-10 cm standing water\n• 🌿 Pulses: Critical at flowering and pod-fill stage\n• 🥬 Vegetables: Every 3-5 days\n• 🌳 Orchards: Weekly but deeply\n\nMention a specific crop for tailored advice.`;
  }
  const waterMap = { low: 'Low (1-2 critical irrigations)', medium: 'Medium (5-7 irrigations total)', high: 'High (continuous/frequent)' };
  const waterMapTE = { low: 'తక్కువ (1-2 సార్లు కీలకం)', medium: 'మధ్యమం (5-7 సార్లు మొత్తం)', high: 'ఎక్కువ (నిరంతర/తరచుగా)' };
  if (lang === 'te') return `**${crop.nameTE || crop.name} నీటిపారుదల:**\n\n💧 నీటి అవసరం: ${waterMapTE[crop.waterRequirement] || crop.waterRequirement}\n📅 వ్యవధి: ${crop.duration}\n\n💡 ఉదయం లేదా సాయంత్రం నీరు పోయండి. మధ్యాహ్నం నీరు పోయవద్దు.`;
  return `**Irrigation for ${crop.name}:**\n\n💧 Water Requirement: ${waterMap[crop.waterRequirement] || crop.waterRequirement}\n📅 Crop Duration: ${crop.duration}\n\n💡 Irrigate in morning or evening. Avoid midday irrigation to reduce evaporation.`;
}

function generateSoilInfo(text, lang) {
  const soilType = extractSoilType(text);
  const soilMap = {
    'black cotton soil': {
      en: `**Black Cotton Soil (Regur):**\n\n• Found in: Telangana, AP, Vidarbha, MP\n• Best crops: Cotton, Soybean, Sorghum, Sunflower, Wheat\n• Characteristics: High clay, retains moisture, cracks in summer\n• pH: 7.5–8.5 (slightly alkaline)\n• 💡 Tip: Add organic matter to improve drainage. Avoid waterlogging.`,
      te: `**నల్ల నేల (రెగర్):**\n\n• ఎక్కడ: తెలంగాణ, AP, విదర్భ\n• అనువైన పంటలు: పత్తి, సోయా, జొన్న, పొద్దుతిరుగుడు\n• లక్షణాలు: అధిక మట్టి, తేమ నిలుపుతుంది, వేసవిలో పగుళ్ళు\n• pH: 7.5–8.5\n• 💡 చిట్కా: సేంద్రీయ పదార్థం కలపండి. నీరు నిల్వ ఉండకుండా చూడండి.`
    },
    'red loamy': {
      en: `**Red Loamy Soil:**\n\n• Found in: AP, Telangana, Tamil Nadu, Karnataka\n• Best crops: Groundnut, Chilli, Millets, Pulses\n• Characteristics: Good drainage, low moisture retention\n• pH: 6.0–7.0\n• 💡 Tip: Regular irrigation needed. Add FYM/compost to improve fertility.`,
      te: `**ఎర్ర నేల:**\n\n• ఎక్కడ: AP, తెలంగాణ, తమిళనాడు\n• అనువైన పంటలు: వేరుశనగ, మిర్చి, జొన్న, పప్పు దినుసులు\n• లక్షణాలు: మంచి పారుదల, తక్కువ తేమ\n• pH: 6.0–7.0\n• 💡 చిట్కా: తరచు నీరు పోయండి. FYM/కంపోస్ట్ కలపండి.`
    },
  };
  const info = soilMap[soilType];
  if (info) return info[lang] || info['en'];
  return lang === 'te'
    ? `**AP నేల రకాలు:**\n\n• 🖤 **నల్ల నేల**: పత్తి, జొన్న కోసం అనుకూలం\n• 🟤 **ఎర్ర నేల**: వేరుశనగ, మిర్చి కోసం అనుకూలం\n• 🟡 **ఒండ్రు నేల**: వరి, గోధుమ కోసం అనుకూలం\n• ⚪ **ఇసుక నేల**: కూరగాయలు, పండ్ల తోటలు\n\nమీ నేల రకం చెప్పండి, వివరమైన సలహా ఇస్తాను!`
    : `**Soil Types in AP:**\n\n• 🖤 **Black Soil**: Best for cotton, sorghum\n• 🟤 **Red Loamy**: Best for groundnut, chilli\n• 🟡 **Alluvial**: Best for rice, wheat\n• ⚪ **Sandy Loam**: Vegetables, horticulture\n\nMention your soil type for specific recommendations!`;
}

function generateGeneral(text, lang) {
  const crop = extractCropName(text);
  if (crop) return generateCropInfo(crop, lang);
  return lang === 'te'
    ? `క్షమించండి, మీ ప్రశ్న అర్థమైంది కాదు.\n\n**ఇలా అడగండి:**\n• "వరి పురుగులకు ఏమి చేయాలి"\n• "నల్ల నేలకు ఏ పంట"\n• "పత్తి ఎరువు వేళ"\n• "మొక్కజొన్న ధర"\n• "టమాటా గురించి చెప్పండి"\n\nసహాయం కోసం "help" అని టైప్ చేయండి.`
    : `Sorry, I didn't understand your question.\n\n**Try asking like this:**\n• "Rice pest management"\n• "Which crop for black soil"\n• "Cotton fertilizer schedule"\n• "Maize market price"\n• "Tell me about tomato"\n\nType "help" for a list of topics.`;
}

// ─── Main ────────────────────────────────────────────────────────────────────

function generateResponse(userMessage) {
  const lang = detectLanguage(userMessage);
  const intent = detectIntent(userMessage);
  const crop = extractCropName(userMessage);

  let response = '';
  let category = 'general';

  switch (intent) {
    case 'greeting':        response = generateGreeting(lang);                       category = 'general';     break;
    case 'help':            response = generateHelp(lang);                            category = 'general';     break;
    case 'cropRecommendation': response = generateCropRecommendation(userMessage, lang); category = 'crop';     break;
    case 'cropInfo':        response = generateCropInfo(crop, lang);                  category = 'crop';        break;
    case 'pestManagement':  response = generatePestResponse(crop, lang);              category = 'pest';        break;
    case 'fertilizer':      response = generateFertilizerResponse(crop, lang);        category = 'fertilizer';  break;
    case 'marketPrice':     response = generateMarketPrice(crop, lang);               category = 'general';     break;
    case 'weather':         response = generateWeatherAdvice(userMessage, lang);      category = 'weather';     break;
    case 'irrigation':      response = generateIrrigationAdvice(crop, lang);          category = 'irrigation';  break;
    case 'soilInfo':        response = generateSoilInfo(userMessage, lang);           category = 'general';     break;
    case 'season':          response = generateCropRecommendation(userMessage, lang); category = 'crop';        break;
    default:                response = generateGeneral(userMessage, lang);            category = 'general';
  }

  return { response, language: lang, category, intent };
}

module.exports = { generateResponse, detectLanguage };


// ─── Context-Aware Response ───────────────────────────────────────────────────

function generateResponseWithContext(userMessage, history = []) {
  // Extract last topic/crop from conversation history
  let contextCrop = null;
  let contextTopic = null;

  for (let i = history.length - 1; i >= 0; i--) {
    const msg = history[i];
    // Find last mentioned crop in previous messages
    if (!contextCrop) {
      contextCrop = extractCropName(msg.content);
    }
    // Find last topic (pest/fertilizer/soil etc)
    if (!contextTopic && msg.role === 'user') {
      const intent = detectIntent(msg.content);
      if (intent !== 'general' && intent !== 'greeting' && intent !== 'help') {
        contextTopic = intent;
      }
    }
    if (contextCrop && contextTopic) break;
  }

  const lang = detectLanguage(userMessage);
  const currentIntent = detectIntent(userMessage);
  const currentCrop = extractCropName(userMessage);

  // ── Handle follow-up questions ────────────────────────────────────────────
  const lower = userMessage.toLowerCase();

  // "what are the disadvantages / advantages / benefits / problems"
  if (/disadvantage|advantage|benefit|problem|drawback|issue|ప్రయోజనాలు|నష్టాలు|సమస్యలు/.test(lower)) {
    if (contextCrop) {
      return generateAdvantagesDisadvantages(contextCrop, lower, lang);
    }
    if (/black soil|నల్ల నేల/.test(lower) || (contextTopic === 'soilInfo')) {
      return generateSoilAdvDis(lower, lang);
    }
  }

  // "tell me more" / "explain more" / "more details" / "ఇంకా చెప్పండి"
  if (/more detail|tell me more|explain more|elaborate|ఇంకా చెప్పండి|మరిన్ని వివరాలు/.test(lower)) {
    if (contextCrop) {
      const fullInfo = generateCropInfo(contextCrop, lang);
      return { response: fullInfo, language: lang, category: 'crop', intent: 'cropInfo' };
    }
  }

  // "how to grow it" / "how to cultivate" / "సాగు ఎలా"
  if (/how to (grow|cultivate|plant|sow)|cultivation|growing tips|సాగు|పండించడం/.test(lower)) {
    const crop = currentCrop || contextCrop;
    if (crop) {
      return { response: generateCultivationTips(crop, lang), language: lang, category: 'crop', intent: 'cropInfo' };
    }
  }

  // Pronoun-based follow-up: "its pests" / "its fertilizer" / "దాని పురుగులు"
  if (/\bits\b|\bthis crop\b|\bthis\b|దాని|దీని/.test(lower) && contextCrop) {
    if (/pest|disease|insect|పురుగు|వ్యాధి/.test(lower)) {
      return { response: generatePestResponse(contextCrop, lang), language: lang, category: 'pest', intent: 'pestManagement' };
    }
    if (/fertilizer|manure|ఎరువు/.test(lower)) {
      return { response: generateFertilizerResponse(contextCrop, lang), language: lang, category: 'fertilizer', intent: 'fertilizer' };
    }
    if (/price|market|ధర/.test(lower)) {
      return { response: generateMarketPrice(contextCrop, lang), language: lang, category: 'general', intent: 'marketPrice' };
    }
    if (/water|irrigat|నీరు/.test(lower)) {
      return { response: generateIrrigationAdvice(contextCrop, lang), language: lang, category: 'irrigation', intent: 'irrigation' };
    }
  }

  // No follow-up matched — use normal intent detection but inherit context crop if needed
  const result = generateResponse(userMessage);

  // If result was 'general/unknown' but we have context crop, use it
  if (result.intent === 'general' && contextCrop && currentIntent === 'general') {
    return { response: generateCropInfo(contextCrop, lang), language: lang, category: 'crop', intent: 'cropInfo' };
  }

  return result;
}

function generateAdvantagesDisadvantages(crop, text, lang) {
  const isAdv = /advantage|benefit|good|pro|ప్రయోజన/.test(text);
  const isDis = /disadvantage|drawback|problem|con|bad|నష్ట|సమస్య/.test(text);

  if (lang === 'te') {
    if (isAdv) {
      return { response: `**${crop.nameTE || crop.name} — ప్రయోజనాలు:**\n\n✅ అధిక మార్కెట్ డిమాండ్ — ${crop.marketPrice}\n✅ దిగుబడి: ${crop.avgYield}\n✅ ${crop.season} సీజన్‌లో బాగా పెరుగుతుంది\n✅ నేలలు: ${crop.soilTypes.join(', ')}\n✅ AP రైతులకు ప్రసిద్ధ పంట\n\n💡 సరైన నేల మరియు నీటి నిర్వహణతో మంచి లాభాలు సాధించవచ్చు.`, language: lang, category: 'crop', intent: 'cropInfo' };
    }
    if (isDis) {
      return { response: `**${crop.nameTE || crop.name} — సవాళ్ళు మరియు నష్టాలు:**\n\n⚠️ నీటి అవసరం: ${crop.waterRequirement} — అధిక ఖర్చు కావచ్చు\n⚠️ వ్యవధి: ${crop.duration} — దీర్ఘ పెట్టుబడి\n⚠️ పురుగులు మరియు వ్యాధులు నిర్వహించాలి\n⚠️ ధరలు మారుతుంటాయి — మార్కెట్ రిస్క్\n⚠️ నైపుణ్యమైన యాజమాన్యం అవసరం\n\n💡 సరైన ప్రణాళికతో ఈ సవాళ్ళను అధిగమించవచ్చు.`, language: lang, category: 'crop', intent: 'cropInfo' };
    }
    return { response: `**${crop.nameTE || crop.name} — ప్రయోజనాలు & సవాళ్ళు:**\n\n✅ **ప్రయోజనాలు:**\n• అధిక మార్కెట్ డిమాండ్ (${crop.marketPrice})\n• దిగుబడి: ${crop.avgYield}\n• ${crop.season} సీజన్‌కు అనువైనది\n\n⚠️ **సవాళ్ళు:**\n• నీటి అవసరం: ${crop.waterRequirement}\n• పురుగులు నిర్వహణ అవసరం\n• ధరలో హెచ్చుతగ్గులు`, language: lang, category: 'crop', intent: 'cropInfo' };
  }

  if (isAdv) {
    return { response: `**${crop.name} — Advantages:**\n\n✅ High market demand — ${crop.marketPrice}\n✅ Good yield potential: ${crop.avgYield}\n✅ Well-suited for ${crop.season} season\n✅ Grows well in: ${crop.soilTypes.join(', ')}\n✅ Popular cash crop in AP/Telangana\n\n💡 With proper management, excellent returns are possible.`, language: lang, category: 'crop', intent: 'cropInfo' };
  }
  if (isDis) {
    return { response: `**${crop.name} — Disadvantages & Challenges:**\n\n⚠️ Water need: ${crop.waterRequirement} — can be costly\n⚠️ Long duration: ${crop.duration} — ties up capital\n⚠️ Pest & disease management required\n⚠️ Market price fluctuations — price risk\n⚠️ Requires skilled crop management\n\n💡 Proper planning and crop insurance can mitigate these risks.`, language: lang, category: 'crop', intent: 'cropInfo' };
  }
  return { response: `**${crop.name} — Pros & Cons:**\n\n✅ **Advantages:**\n• High market demand (${crop.marketPrice})\n• Yield: ${crop.avgYield}\n• Good for ${crop.season} season\n\n⚠️ **Challenges:**\n• Water need: ${crop.waterRequirement}\n• Needs pest management\n• Price fluctuations possible`, language: lang, category: 'crop', intent: 'cropInfo' };
}

function generateSoilAdvDis(text, lang) {
  const isAdv = /advantage|benefit|good|ప్రయోజన/.test(text);
  if (lang === 'te') {
    if (isAdv) return { response: `**నల్ల నేల — ప్రయోజనాలు:**\n\n✅ తేమ ఎక్కువ కాలం నిలుపుతుంది\n✅ సహజంగా పోషకాలు అధికంగా ఉంటాయి\n✅ పత్తి, జొన్న, సోయా కు అద్భుతం\n✅ తక్కువ నీటి ఖర్చు\n✅ AP, తెలంగాణలో విస్తారంగా ఉంది`, language: lang, category: 'general', intent: 'soilInfo' };
    return { response: `**నల్ల నేల — నష్టాలు:**\n\n⚠️ వేసవిలో పగుళ్ళు ఏర్పడతాయి\n⚠️ అధిక నీరు పోస్తే జిగటగా అవుతుంది\n⚠️ దున్నడం కష్టం — అధిక శ్రమ\n⚠️ pH ఎక్కువ — సున్నపు అవసరం కావచ్చు\n⚠️ వరి పెంచడానికి అనుకూలం కాదు`, language: lang, category: 'general', intent: 'soilInfo' };
  }
  if (isAdv) return { response: `**Black Soil — Advantages:**\n\n✅ Retains moisture for longer periods\n✅ Naturally rich in calcium, potassium, magnesium\n✅ Excellent for cotton, sorghum, soybean\n✅ Lower irrigation costs\n✅ Self-ploughing due to swelling/shrinking`, language: lang, category: 'general', intent: 'soilInfo' };
  return { response: `**Black Soil — Disadvantages:**\n\n⚠️ Cracks in summer — root damage risk\n⚠️ Becomes sticky and waterlogged in heavy rain\n⚠️ Heavy and difficult to till\n⚠️ High pH — may need lime treatment\n⚠️ Not suitable for rice cultivation`, language: lang, category: 'general', intent: 'soilInfo' };
}

function generateCultivationTips(crop, lang) {
  if (lang === 'te') {
    return `**${crop.nameTE || crop.name} సాగు విధానం:**\n\n📅 **సీజన్:** ${crop.season}\n⏱️ **వ్యవధి:** ${crop.duration}\n🌱 **అనువైన నేల:** ${crop.soilTypes.join(', ')}\n💧 **నీటి అవసరం:** ${crop.waterRequirement}\n\n**విత్తే విధానం:**\n• విత్తన శుద్ధి చేయండి\n• సరైన దూరంలో విత్తాలి\n• మొదటి వర్షాల తర్వాత విత్తడం మంచిది\n\n**ఎరువులు:**\n${crop.fertilizers.map((f, i) => `• ${f.stageTE || f.stage}: ${f.fertilizerTE || f.fertilizer} (${f.quantity})`).join('\n')}\n\n📊 **దిగుబడి:** ${crop.avgYield}\n💰 **ధర:** ${crop.marketPrice}`;
  }
  return `**${crop.name} — Cultivation Guide:**\n\n📅 **Season:** ${crop.season}\n⏱️ **Duration:** ${crop.duration}\n🌱 **Suitable soils:** ${crop.soilTypes.join(', ')}\n💧 **Water need:** ${crop.waterRequirement}\n\n**Sowing:**\n• Treat seeds before sowing\n• Maintain proper spacing\n• Sow after first monsoon rains\n\n**Fertilizer stages:**\n${crop.fertilizers.map((f, i) => `• ${f.stage}: ${f.fertilizer} (${f.quantity})`).join('\n')}\n\n📊 **Expected yield:** ${crop.avgYield}\n💰 **Market price:** ${crop.marketPrice}`;
}

module.exports = { generateResponse, generateResponseWithContext, detectLanguage };


// ─── Parse farmer context from message ───────────────────────────────────────
function parseFarmerContext(message) {
  const match = message.match(/\[Farmer context: (.+?)\]$/);
  if (!match) return null;
  const ctx = {};
  match[1].split(', ').forEach(part => {
    const [key, ...val] = part.split(':');
    if (key && val.length) ctx[key.trim().toLowerCase()] = val.join(':').trim();
  });
  return ctx;
}

function generateResponseWithContextAndProfile(userMessage, history = []) {
  // Strip farmer context from message before display
  const cleanMessage = userMessage.replace(/\s*\[Farmer context: .+?\]$/, '').trim();
  const farmerCtx = parseFarmerContext(userMessage);

  const result = generateResponseWithContext(cleanMessage, history);

  // Enhance response with farmer-specific context
  if (farmerCtx && result.response) {
    const lang = detectLanguage(cleanMessage);
    const soil = farmerCtx.soil;
    const district = farmerCtx.district;
    const land = farmerCtx.land;

    // Add personalized prefix if we have context and it's a crop recommendation
    if (result.intent === 'cropRecommendation' && soil) {
      const prefix = lang === 'te'
        ? `🎯 మీ ${soil} నేల ఆధారంగా${district ? ` (${district})` : ''} సూచనలు:\n\n`
        : `🎯 Personalized for your ${soil}${district ? ` in ${district}` : ''}:\n\n`;
      result.response = prefix + result.response;
    }

    // Add land-size context to calculator hints
    if (result.intent === 'cropInfo' && land) {
      const suffix = lang === 'te'
        ? `\n\n💡 మీ ${land} భూమికి: **దిగుబడి కాలిక్యులేటర్** ట్యాబ్‌లో లాభం లెక్కించండి.`
        : `\n\n💡 For your ${land}: Use the **Calculator** tab to estimate profit for your land size.`;
      result.response += suffix;
    }
  }

  return result;
}

module.exports = { generateResponse, generateResponseWithContext, generateResponseWithContextAndProfile, detectLanguage };
