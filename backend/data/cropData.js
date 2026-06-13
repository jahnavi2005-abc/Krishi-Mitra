const crops = [
  {
    name: "Rice (Paddy)", nameTE: "వరి",
    season: "kharif",
    soilTypes: ["clay", "loamy", "alluvial"],
    waterRequirement: "high",
    duration: "100-150 days",
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "West Bengal"],
    description: "Rice is the staple food crop of Andhra Pradesh. Kharif season (June-July sowing) is ideal.",
    descriptionTE: "వరి ఆంధ్రప్రదేశ్ యొక్క ప్రధాన ఆహార పంట. ఖరీఫ్ సీజన్ (జూన్-జూలై విత్తడం) అనువైనది.",
    pestManagement: [
      { pest: "Brown Plant Hopper", pestTE: "గోధుమ రంగు మొక్కజొన్న హాపర్", solution: "Use Imidacloprid 17.8% SL @ 0.3ml/L or drain water from field for 3-4 days", solutionTE: "ఇమిడాక్లోప్రిడ్ 17.8% SL @ 0.3ml/L వాడండి లేదా 3-4 రోజులు పొలంలో నీరు తీయండి" },
      { pest: "Stem Borer", pestTE: "కాండం తొలుచు పురుగు", solution: "Apply Carbofuran 3G granules @ 25 kg/ha during tillering stage", solutionTE: "దుక్కి దశలో కార్బోఫురాన్ 3G గ్రాన్యూల్స్ @ 25 కి.గ్రా/హెక్టార్ వేయండి" },
      { pest: "Leaf Folder", pestTE: "ఆకు మడత పురుగు", solution: "Spray Chlorantraniliprole 18.5 SC @ 0.3ml/L water", solutionTE: "క్లోరాంట్రానిలీప్రోల్ 18.5 SC @ 0.3ml/L నీటిలో చల్లండి" }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "DAP + MOP", fertilizerTE: "DAP + MOP", quantity: "50 kg DAP + 25 kg MOP per acre" },
      { stage: "Tillering (21 days)", stageTE: "21 రోజులకు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "25 kg per acre" },
      { stage: "Panicle Initiation", stageTE: "తంపులు కనిపించేటప్పుడు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "20 kg Urea + 15 kg MOP per acre" }
    ],
    avgYield: "25-35 quintals/acre",
    marketPrice: "₹2000-2200/quintal (MSP)"
  },
  {
    name: "Cotton", nameTE: "పత్తి",
    season: "kharif",
    soilTypes: ["black cotton soil", "red loamy", "deep alluvial"],
    waterRequirement: "medium",
    duration: "160-200 days",
    states: ["Andhra Pradesh", "Telangana", "Maharashtra", "Gujarat"],
    description: "Cotton (Bt Cotton) is a major commercial crop. Sow in May-June after pre-monsoon showers.",
    descriptionTE: "పత్తి (Bt పత్తి) ఒక ప్రధాన వాణిజ్య పంట. మే-జూన్ లో వర్షాలు పడిన తర్వాత విత్తాలి.",
    pestManagement: [
      { pest: "Pink Bollworm", pestTE: "గులాబీ రంగు పురుగు", solution: "Use pheromone traps @ 5/acre. Spray Spinosad 45 SC @ 0.3ml/L", solutionTE: "పెరోమోన్ ట్రాప్లు @ 5/ఎకరా వాడండి. స్పినోసాడ్ 45 SC @ 0.3ml/L చల్లండి" },
      { pest: "Whitefly", pestTE: "తెల్ల ఈగ", solution: "Spray Diafenthiuron 50 WP @ 1g/L. Avoid excess nitrogen", solutionTE: "డయాఫెన్తియురాన్ 50 WP @ 1g/L చల్లండి. అధిక నత్రజని వేయవద్దు" },
      { pest: "Aphids", pestTE: "పేనుబంక", solution: "Use yellow sticky traps. Spray Flonicamid 50 WG @ 0.3g/L", solutionTE: "పసుపు రంగు స్టిక్కీ ట్రాప్లు వాడండి. ఫ్లోనికమిడ్ 50 WG @ 0.3g/L చల్లండి" }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "SSP + MOP", fertilizerTE: "SSP + MOP", quantity: "100 kg SSP + 40 kg MOP per acre" },
      { stage: "30 days", stageTE: "30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "30 kg per acre" },
      { stage: "60 days (boll formation)", stageTE: "60 రోజులు", fertilizer: "Urea + Boron", fertilizerTE: "యూరియా + బోరాన్", quantity: "20 kg Urea + 1 kg Borax per acre" }
    ],
    avgYield: "8-15 quintals/acre",
    marketPrice: "₹6500-7000/quintal (MSP)"
  },
  {
    name: "Groundnut", nameTE: "వేరుశనగ",
    season: "kharif",
    soilTypes: ["sandy loam", "red loamy", "well-drained"],
    waterRequirement: "medium",
    duration: "100-120 days",
    states: ["Andhra Pradesh", "Telangana", "Gujarat", "Rajasthan"],
    description: "Groundnut is an important oilseed and food crop. Sow in June-July with proper spacing.",
    descriptionTE: "వేరుశనగ ముఖ్యమైన నూనె గింజ మరియు ఆహార పంట. జూన్-జూలై లో సరైన దూరంలో విత్తాలి.",
    pestManagement: [
      { pest: "Leaf Miner", pestTE: "ఆకు తొలుచు పురుగు", solution: "Spray Dimethoate 30 EC @ 2ml/L at early stage", solutionTE: "మొదటి దశలో డైమెథోయేట్ 30 EC @ 2ml/L చల్లండి" },
      { pest: "Tikka Disease (Cercospora)", pestTE: "టిక్కా వ్యాధి", solution: "Spray Mancozeb 75 WP @ 2.5g/L or Propiconazole @ 0.5ml/L", solutionTE: "మాంకోజెబ్ 75 WP @ 2.5g/L లేదా ప్రొపికోనజోల్ @ 0.5ml/L చల్లండి" }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "SSP + Gypsum", fertilizerTE: "SSP + జిప్సమ్", quantity: "100 kg SSP + 150 kg Gypsum per acre" },
      { stage: "30 days", stageTE: "30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "10 kg per acre" }
    ],
    avgYield: "8-12 quintals/acre",
    marketPrice: "₹5550/quintal (MSP)"
  },
  {
    name: "Tomato", nameTE: "టమాటా",
    season: "rabi",
    soilTypes: ["sandy loam", "red loamy", "well-drained clay loam"],
    waterRequirement: "medium",
    duration: "90-120 days",
    states: ["Andhra Pradesh", "Telangana", "Karnataka", "Maharashtra"],
    description: "Tomato is a high-value vegetable crop. Plant seedlings in October-November for rabi season.",
    descriptionTE: "టమాటా అధిక విలువైన కూరగాయ పంట. రబీ సీజన్‌లో అక్టోబర్-నవంబర్ లో మొలకలు నాటాలి.",
    pestManagement: [
      { pest: "Tomato Leaf Curl Virus (TLCV)", pestTE: "ఆకు మెలికె వైరస్", solution: "Control whitefly vector with Imidacloprid. Remove infected plants. Use reflective mulch.", solutionTE: "ఇమిడాక్లోప్రిడ్ తో తెల్ల ఈగలను నియంత్రించండి. వ్యాధి గల మొక్కలు తీసివేయండి." },
      { pest: "Fruit Borer", pestTE: "కాయలు తొలుచు పురుగు", solution: "Spray Chlorantraniliprole 18.5 SC @ 0.3ml/L. Install pheromone traps", solutionTE: "క్లోరాంట్రానిలీప్రోల్ 18.5 SC @ 0.3ml/L చల్లండి. పెరోమోన్ ట్రాప్లు పెట్టండి" },
      { pest: "Early Blight", pestTE: "తొలి రాలు వ్యాధి", solution: "Spray Mancozeb + Carbendazim @ 2g/L every 10 days", solutionTE: "ప్రతి 10 రోజులకు మాంకోజెబ్ + కార్బెండజిమ్ @ 2g/L చల్లండి" }
    ],
    fertilizers: [
      { stage: "Transplanting", stageTE: "నాటే సమయం", fertilizer: "FYM + DAP", fertilizerTE: "FYM + DAP", quantity: "4 tonnes FYM + 50 kg DAP per acre" },
      { stage: "15 days after transplant", stageTE: "నాటిన 15 రోజులకు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "20 kg each per acre" },
      { stage: "Flowering", stageTE: "పువ్వుల సమయం", fertilizer: "NPK 19:19:19", fertilizerTE: "NPK 19:19:19", quantity: "5 kg/acre through drip" }
    ],
    avgYield: "200-300 quintals/acre",
    marketPrice: "₹500-2000/quintal (varies)"
  },
  {
    name: "Chilli", nameTE: "మిర్చి",
    season: "kharif",
    soilTypes: ["sandy loam", "red loamy", "black cotton"],
    waterRequirement: "medium",
    duration: "150-180 days",
    states: ["Andhra Pradesh", "Telangana", "Karnataka"],
    description: "Andhra Pradesh is the largest chilli producer. Guntur chilli is world-famous. Sow June-July.",
    descriptionTE: "ఆంధ్రప్రదేశ్ అతిపెద్ద మిర్చి ఉత్పత్తిదారు. గుంటూరు మిర్చి ప్రపంచ ప్రసిద్ధి. జూన్-జూలై విత్తాలి.",
    pestManagement: [
      { pest: "Thrips", pestTE: "తొర్రలు", solution: "Spray Fipronil 5 SC @ 1.5ml/L. Avoid excessive nitrogen fertilizer", solutionTE: "ఫిప్రోనిల్ 5 SC @ 1.5ml/L చల్లండి. అధిక నత్రజని వేయవద్దు" },
      { pest: "Powdery Mildew", pestTE: "పొడి తెగులు", solution: "Spray Hexaconazole 5 SC @ 1ml/L or Sulphur 80 WP @ 2.5g/L", solutionTE: "హెక్సాకోనజోల్ 5 SC @ 1ml/L లేదా సల్ఫర్ 80 WP @ 2.5g/L చల్లండి" }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "FYM + NPK", fertilizerTE: "FYM + NPK", quantity: "5 tonnes FYM + 50 kg NPK (17:17:17) per acre" },
      { stage: "45 days", stageTE: "45 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "25 kg per acre" }
    ],
    avgYield: "15-25 quintals/acre (dry)",
    marketPrice: "₹8000-15000/quintal (varies)"
  },
  {
    name: "Maize (Corn)", nameTE: "మొక్కజొన్న",
    season: "kharif",
    soilTypes: ["loamy", "sandy loam", "well-drained"],
    waterRequirement: "medium",
    duration: "80-95 days",
    states: ["Andhra Pradesh", "Telangana", "Karnataka", "Maharashtra"],
    description: "Maize is a versatile crop for food, feed and starch. Sow June-July after first monsoon.",
    descriptionTE: "మొక్కజొన్న ఆహారం, పశుగ్రాసం మరియు స్టార్చ్ కు బహుముఖ పంట. మొదటి వర్షాల తర్వాత జూన్-జూలై లో విత్తాలి.",
    pestManagement: [
      { pest: "Fall Army Worm", pestTE: "ఫాల్ ఆర్మీ వర్మ్", solution: "Apply sand+Emamectin benzoate mixture in leaf whorl. Spray Chlorantraniliprole @ 0.4ml/L", solutionTE: "ఆకుల గుండులో ఇసుక+ఎమామెక్టిన్ మిశ్రమం వేయండి" },
      { pest: "Stem Borer", pestTE: "కాండం తొలుచు పురుగు", solution: "Apply Carbofuran 3G @ 10 kg/acre in leaf whorl at 15-20 days", solutionTE: "15-20 రోజులకు ఆకు గుండులో కార్బోఫురాన్ 3G @ 10 కి.గ్రా/ఎకరా వేయండి" }
    ],
    fertilizers: [
      { stage: "Sowing", stageTE: "విత్తేటప్పుడు", fertilizer: "DAP + MOP", fertilizerTE: "DAP + MOP", quantity: "50 kg DAP + 20 kg MOP per acre" },
      { stage: "25-30 days (knee high)", stageTE: "25-30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "40 kg per acre" },
      { stage: "50-55 days (tasseling)", stageTE: "50-55 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "30 kg per acre" }
    ],
    avgYield: "25-35 quintals/acre",
    marketPrice: "₹1870/quintal (MSP)"
  },
  {
    name: "Soybean", nameTE: "సోయా బీన్",
    season: "kharif",
    soilTypes: ["black cotton soil", "loamy", "well-drained clay"],
    waterRequirement: "medium",
    duration: "90-110 days",
    states: ["Andhra Pradesh", "Telangana", "Maharashtra", "Madhya Pradesh"],
    description: "Soybean is a high-protein oilseed crop. Sow in June-July after onset of monsoon.",
    descriptionTE: "సోయా బీన్ అధిక ప్రొటీన్ గల నూనె గింజ పంట. మాన్సూన్ ప్రారంభంలో జూన్-జూలై లో విత్తాలి.",
    pestManagement: [
      { pest: "Girdle Beetle", pestTE: "గర్డిల్ బీటిల్", solution: "Remove and destroy infected stems. Spray Chlorpyrifos 20 EC @ 2ml/L at early stage.", solutionTE: "సోకిన కాండాలు తీసివేయండి. మొదటి దశలో క్లోర్పైరిఫాస్ 20 EC @ 2ml/L చల్లండి." },
      { pest: "Yellow Mosaic Virus", pestTE: "పసుపు మొజాయిక్ వైరస్", solution: "Control whitefly with Imidacloprid 17.8 SL @ 0.3ml/L. Remove infected plants immediately.", solutionTE: "ఇమిడాక్లోప్రిడ్ 17.8 SL @ 0.3ml/L తో తెల్లఈగలు నియంత్రించండి. వ్యాధి మొక్కలు తీసివేయండి." }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "SSP + MOP (no urea — fixes own nitrogen)", fertilizerTE: "SSP + MOP (యూరియా వద్దు)", quantity: "100 kg SSP + 25 kg MOP per acre" },
      { stage: "30 days (if pale)", stageTE: "30 రోజులు", fertilizer: "Urea (only if yellowing)", fertilizerTE: "యూరియా (పసుపు పడితే మాత్రమే)", quantity: "10 kg per acre" }
    ],
    avgYield: "8-12 quintals/acre",
    marketPrice: "₹4600/quintal (MSP)"
  },
  {
    name: "Sunflower", nameTE: "పొద్దుతిరుగుడు",
    season: "rabi",
    soilTypes: ["loamy", "sandy loam", "red loamy", "well-drained"],
    waterRequirement: "medium",
    duration: "90-100 days",
    states: ["Andhra Pradesh", "Telangana", "Karnataka", "Maharashtra"],
    description: "Sunflower is an important oilseed crop for rabi season. Sow October-November.",
    descriptionTE: "పొద్దుతిరుగుడు రబీ సీజన్ ముఖ్యమైన నూనె పంట. అక్టోబర్-నవంబర్ లో విత్తాలి.",
    pestManagement: [
      { pest: "Head Borer", pestTE: "తల తొలుచు పురుగు", solution: "Spray Chlorantraniliprole 18.5 SC @ 0.3ml/L at head formation stage.", solutionTE: "తల ఏర్పడే దశలో క్లోరాంట్రానిలీప్రోల్ 18.5 SC @ 0.3ml/L చల్లండి." },
      { pest: "Alternaria Blight", pestTE: "ఆల్టర్నేరియా తెగులు", solution: "Spray Mancozeb 75 WP @ 2.5g/L at 30 and 45 days after sowing.", solutionTE: "విత్తిన 30 మరియు 45 రోజులకు మాంకోజెబ్ 75 WP @ 2.5g/L చల్లండి." }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "DAP + MOP + Borax", fertilizerTE: "DAP + MOP + బోరాక్స్", quantity: "50 kg DAP + 30 kg MOP + 2 kg Borax per acre" },
      { stage: "30 days", stageTE: "30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "25 kg per acre" }
    ],
    avgYield: "6-10 quintals/acre",
    marketPrice: "₹6760/quintal (MSP)"
  },
  {
    name: "Onion", nameTE: "ఉల్లిపాయ",
    season: "rabi",
    soilTypes: ["loamy", "sandy loam", "well-drained red"],
    waterRequirement: "medium",
    duration: "120-150 days",
    states: ["Andhra Pradesh", "Telangana", "Maharashtra", "Karnataka"],
    description: "Onion is a high-value vegetable crop. Transplant seedlings in October-November for rabi.",
    descriptionTE: "ఉల్లిపాయ అధిక విలువైన కూరగాయ పంట. రబీ కోసం అక్టోబర్-నవంబర్ లో మొలకలు నాటాలి.",
    pestManagement: [
      { pest: "Thrips", pestTE: "తొర్రలు", solution: "Spray Fipronil 5 SC @ 1.5ml/L or Spinosad 45 SC @ 0.3ml/L. Avoid water stress.", solutionTE: "ఫిప్రోనిల్ 5 SC @ 1.5ml/L లేదా స్పినోసాడ్ 45 SC @ 0.3ml/L చల్లండి." },
      { pest: "Purple Blotch", pestTE: "ఊదా మచ్చ వ్యాధి", solution: "Spray Iprodione 50 WP @ 2g/L or Mancozeb 75 WP @ 2.5g/L every 10 days.", solutionTE: "ప్రతి 10 రోజులకు ఇప్రోడియోన్ 50 WP @ 2g/L చల్లండి." }
    ],
    fertilizers: [
      { stage: "Transplanting", stageTE: "నాటే సమయం", fertilizer: "FYM + SSP + MOP", fertilizerTE: "FYM + SSP + MOP", quantity: "5 tonnes FYM + 75 kg SSP + 50 kg MOP per acre" },
      { stage: "21 days after transplant", stageTE: "21 రోజులకు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "30 kg per acre" },
      { stage: "45 days", stageTE: "45 రోజులు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "20 kg Urea + 20 kg MOP per acre" }
    ],
    avgYield: "80-120 quintals/acre",
    marketPrice: "₹800-2500/quintal (varies)"
  },
  {
    name: "Turmeric", nameTE: "పసుపు",
    season: "kharif",
    soilTypes: ["loamy", "sandy loam", "red loamy", "well-drained clay loam"],
    waterRequirement: "medium",
    duration: "210-240 days",
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "Odisha"],
    description: "Andhra Pradesh is a major turmeric producer. Erode and Nizamabad varieties are famous. Plant in May-June.",
    descriptionTE: "ఆంధ్రప్రదేశ్ ప్రధాన పసుపు ఉత్పత్తిదారు. మే-జూన్ లో నాటాలి.",
    pestManagement: [
      { pest: "Rhizome Rot", pestTE: "దుంప కుళ్ళు వ్యాధి", solution: "Treat rhizomes with Mancozeb @ 3g/L before planting. Ensure proper drainage.", solutionTE: "నాటే ముందు దుంపలను మాంకోజెబ్ @ 3g/L లో నానబెట్టండి. పారుదల నిర్ధారించుకోండి." },
      { pest: "Shoot Borer", pestTE: "రెమ్మ తొలుచు పురుగు", solution: "Spray Chlorpyrifos 20 EC @ 2ml/L at 30-day intervals.", solutionTE: "30 రోజుల వ్యవధిలో క్లోర్పైరిఫాస్ 20 EC @ 2ml/L చల్లండి." }
    ],
    fertilizers: [
      { stage: "Planting", stageTE: "నాటే సమయం", fertilizer: "FYM + Neem cake", fertilizerTE: "FYM + వేప పిండి", quantity: "8 tonnes FYM + 200 kg Neem cake per acre" },
      { stage: "60 days", stageTE: "60 రోజులు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "25 kg each per acre" },
      { stage: "120 days", stageTE: "120 రోజులు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "25 kg each per acre" }
    ],
    avgYield: "25-40 quintals/acre (dry)",
    marketPrice: "₹7000-14000/quintal (varies)"
  },
  {
    name: "Banana", nameTE: "అరటి",
    season: "perennial",
    soilTypes: ["loamy", "alluvial", "sandy loam", "well-drained clay loam"],
    waterRequirement: "high",
    duration: "11-13 months",
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "Maharashtra"],
    description: "Banana is a high-value perennial crop. Grand Naine and Robusta are popular varieties in AP.",
    descriptionTE: "అరటి అధిక విలువైన శాశ్వత పంట. గ్రాండ్ నైన్ మరియు రొబస్టా AP లో ప్రసిద్ధ రకాలు.",
    pestManagement: [
      { pest: "Sigatoka Leaf Spot", pestTE: "సిగాటోకా ఆకు మచ్చ", solution: "Spray Propiconazole 25 EC @ 0.5ml/L or Mancozeb 75 WP @ 2.5g/L every 21 days.", solutionTE: "ప్రతి 21 రోజులకు ప్రొపికోనజోల్ 25 EC @ 0.5ml/L చల్లండి." },
      { pest: "Banana Weevil", pestTE: "అరటి బీటిల్", solution: "Apply Chlorpyrifos 20 EC @ 5ml/L around the base. Use pheromone traps.", solutionTE: "మొక్క మొదలు చుట్టూ క్లోర్పైరిఫాస్ 20 EC @ 5ml/L వేయండి." }
    ],
    fertilizers: [
      { stage: "Planting", stageTE: "నాటే సమయం", fertilizer: "FYM + DAP + MOP", fertilizerTE: "FYM + DAP + MOP", quantity: "10 kg FYM + 100g DAP + 100g MOP per plant" },
      { stage: "3 months", stageTE: "3 నెలలు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "150g Urea + 150g MOP per plant" },
      { stage: "6 months", stageTE: "6 నెలలు", fertilizer: "Urea + MOP + Micronutrients", fertilizerTE: "యూరియా + MOP + సూక్ష్మపోషకాలు", quantity: "150g Urea + 200g MOP per plant" }
    ],
    avgYield: "250-350 quintals/acre",
    marketPrice: "₹1500-4000/quintal (varies)"
  },
  {
    name: "Sugarcane", nameTE: "చెరకు",
    season: "perennial",
    soilTypes: ["loamy", "clay loam", "alluvial", "black cotton soil"],
    waterRequirement: "high",
    duration: "12-18 months",
    states: ["Andhra Pradesh", "Telangana", "Uttar Pradesh", "Maharashtra"],
    description: "Sugarcane is a long-duration cash crop. Plant setts in October-November or February-March.",
    descriptionTE: "చెరకు దీర్ఘకాలిక నగదు పంట. అక్టోబర్-నవంబర్ లేదా ఫిబ్రవరి-మార్చి లో నాటాలి.",
    pestManagement: [
      { pest: "Early Shoot Borer", pestTE: "తొలి రెమ్మ తొలుచు పురుగు", solution: "Apply Carbofuran 3G @ 8 kg/acre in soil at planting. Spray Chlorantraniliprole @ 0.4ml/L.", solutionTE: "నాటే సమయంలో కార్బోఫురాన్ 3G @ 8 కి.గ్రా/ఎకరా వేయండి." },
      { pest: "Red Rot Disease", pestTE: "ఎర్ర కుళ్ళు వ్యాధి", solution: "Use disease-free setts. Treat with Carbendazim 50 WP @ 1g/L before planting.", solutionTE: "వ్యాధి రహిత విత్తన ముక్కలు వాడండి. నాటే ముందు కార్బెండజిమ్ 50 WP @ 1g/L లో నానబెట్టండి." }
    ],
    fertilizers: [
      { stage: "Basal (planting)", stageTE: "నాటే సమయం", fertilizer: "FYM + SSP + MOP", fertilizerTE: "FYM + SSP + MOP", quantity: "10 tonnes FYM + 150 kg SSP + 60 kg MOP per acre" },
      { stage: "30 days", stageTE: "30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "50 kg per acre" },
      { stage: "90 days", stageTE: "90 రోజులు", fertilizer: "Urea + MOP", fertilizerTE: "యూరియా + MOP", quantity: "50 kg Urea + 40 kg MOP per acre" }
    ],
    avgYield: "350-450 quintals/acre",
    marketPrice: "₹350-400/quintal (FRP)"
  },
  {
    name: "Okra (Bhindi)", nameTE: "బెండకాయ",
    season: "kharif",
    soilTypes: ["loamy", "sandy loam", "well-drained red"],
    waterRequirement: "medium",
    duration: "45-60 days (first harvest)",
    states: ["Andhra Pradesh", "Telangana", "All India"],
    description: "Okra is a fast-growing vegetable crop. Sow June-July for kharif or February-March for summer.",
    descriptionTE: "బెండకాయ వేగంగా పెరిగే కూరగాయ పంట. ఖరీఫ్‌కు జూన్-జూలై, వేసవికి ఫిబ్రవరి-మార్చి విత్తాలి.",
    pestManagement: [
      { pest: "Yellow Vein Mosaic Virus", pestTE: "పసుపు నరాల మొజాయిక్", solution: "Control whitefly with Imidacloprid @ 0.3ml/L. Remove infected plants. Use virus-resistant varieties.", solutionTE: "ఇమిడాక్లోప్రిడ్ @ 0.3ml/L తో తెల్లఈగ నియంత్రించండి. సోకిన మొక్కలు తీసివేయండి." },
      { pest: "Fruit Borer", pestTE: "కాయలు తొలుచు పురుగు", solution: "Spray Emamectin benzoate 5 SG @ 0.4g/L. Pick and destroy infected fruits.", solutionTE: "ఎమామెక్టిన్ బెంజోయేట్ 5 SG @ 0.4g/L చల్లండి. సోకిన కాయలు నాశనం చేయండి." }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "FYM + DAP", fertilizerTE: "FYM + DAP", quantity: "4 tonnes FYM + 40 kg DAP per acre" },
      { stage: "30 days", stageTE: "30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "20 kg per acre" }
    ],
    avgYield: "40-60 quintals/acre",
    marketPrice: "₹1000-3000/quintal (varies)"
  },
  {
    name: "Sorghum (Jowar)", nameTE: "జొన్న",
    season: "kharif",
    soilTypes: ["black cotton soil", "loamy", "red loamy", "medium black"],
    waterRequirement: "low",
    duration: "100-120 days",
    states: ["Andhra Pradesh", "Telangana", "Maharashtra", "Karnataka"],
    description: "Jowar is a drought-tolerant staple crop. Excellent for dry regions with low rainfall. Sow June-July.",
    descriptionTE: "జొన్న కరువు తట్టుకునే ప్రధాన పంట. తక్కువ వర్షం పడే ప్రాంతాలకు అద్భుతమైనది. జూన్-జూలై విత్తాలి.",
    pestManagement: [
      { pest: "Shoot Fly", pestTE: "రెమ్మ ఈగ", solution: "Seed treatment with Imidacloprid 70 WS @ 7g/kg seed. Sow on time after monsoon onset.", solutionTE: "విత్తనాలను ఇమిడాక్లోప్రిడ్ 70 WS @ 7g/kg తో శుద్ధి చేయండి." },
      { pest: "Grain Midge", pestTE: "గింజ మిడ్జ్", solution: "Spray Malathion 50 EC @ 2ml/L at 50% flowering stage.", solutionTE: "50% పూత దశలో మలాథియాన్ 50 EC @ 2ml/L చల్లండి." }
    ],
    fertilizers: [
      { stage: "Basal", stageTE: "మొదటి", fertilizer: "DAP", fertilizerTE: "DAP", quantity: "50 kg per acre" },
      { stage: "25-30 days", stageTE: "25-30 రోజులు", fertilizer: "Urea", fertilizerTE: "యూరియా", quantity: "30 kg per acre" }
    ],
    avgYield: "10-18 quintals/acre",
    marketPrice: "₹3180/quintal (MSP)"
  },
  {
    name: "Mango", nameTE: "మామిడి",
    season: "perennial",
    soilTypes: ["loamy", "sandy loam", "red loamy", "alluvial"],
    waterRequirement: "low",
    duration: "3-5 years (first fruit), then annual",
    states: ["Andhra Pradesh", "Telangana", "Uttar Pradesh", "Gujarat"],
    description: "AP is the largest mango producer in India. Banginapalli, Totapuri and Alphonso are famous varieties.",
    descriptionTE: "AP భారతదేశంలో అతిపెద్ద మామిడి ఉత్పత్తిదారు. బంగినపల్లి, తోతాపురి ప్రసిద్ధ రకాలు.",
    pestManagement: [
      { pest: "Mango Hopper", pestTE: "మామిడి హాపర్", solution: "Spray Imidacloprid 17.8 SL @ 0.3ml/L at bud burst and again at fruit set.", solutionTE: "మొగ్గ రావడం మరియు కాయ ఏర్పడే సమయంలో ఇమిడాక్లోప్రిడ్ 17.8 SL @ 0.3ml/L చల్లండి." },
      { pest: "Powdery Mildew", pestTE: "పొడి తెగులు", solution: "Spray Hexaconazole 5 SC @ 1ml/L or Sulphur 80 WP @ 3g/L at panicle emergence.", solutionTE: "పూత వచ్చే సమయంలో హెక్సాకోనజోల్ 5 SC @ 1ml/L చల్లండి." },
      { pest: "Fruit Fly", pestTE: "పండు ఈగ", solution: "Use methyl eugenol traps @ 4/acre. Cover fruits with paper bags at marble stage.", solutionTE: "మిథైల్ యుజెనాల్ ట్రాప్లు @ 4/ఎకరా పెట్టండి. పండు పెద్దదయ్యాక కాగితం సంచులు తొడగండి." }
    ],
    fertilizers: [
      { stage: "June-July (post-harvest)", stageTE: "జూన్-జూలై", fertilizer: "FYM + NPK", fertilizerTE: "FYM + NPK", quantity: "50 kg FYM + 1 kg Urea + 0.5 kg SSP + 0.75 kg MOP per tree" },
      { stage: "October (pre-flowering)", stageTE: "అక్టోబర్", fertilizer: "MOP + Micronutrients", fertilizerTE: "MOP + సూక్ష్మపోషకాలు", quantity: "0.5 kg MOP + 50g ZnSO4 per tree" }
    ],
    avgYield: "80-150 quintals/acre (mature orchard)",
    marketPrice: "₹2000-8000/quintal (variety-dependent)"
  }
];

module.exports = crops;
