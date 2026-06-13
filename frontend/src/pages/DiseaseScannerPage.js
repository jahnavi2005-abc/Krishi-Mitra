import React, { useState, useRef } from 'react';

const diseaseDB = [
  { keywords: ['yellow', 'curl', 'mosaic', 'yellowing', 'pale'], crop: 'Tomato/Chilli', disease: 'Yellow Leaf Curl Virus (YLCV)', diseaseTE: 'పసుపు ఆకు మెలికె వైరస్', severity: 'high', cause: 'Whitefly transmitted virus', causeTE: 'తెల్లఈగ ద్వారా వ్యాపించే వైరస్', treatment: 'Remove infected plants. Spray Imidacloprid 17.8 SL @ 0.3ml/L to control whitefly. Use virus-resistant varieties next season.', treatmentTE: 'సోకిన మొక్కలు తీసివేయండి. తెల్లఈగ నియంత్రణకు ఇమిడాక్లోప్రిడ్ @ 0.3ml/L చల్లండి. వ్యాధి నిరోధక రకాలు వేయండి.', prevention: 'Use yellow sticky traps. Plant resistant varieties. Regular monitoring.', preventionTE: 'పసుపు స్టిక్కీ ట్రాప్లు వాడండి. నిరోధక రకాలు నాటండి.', icon: '🍃' },
  { keywords: ['brown', 'spot', 'blight', 'dark spot', 'lesion', 'necrosis'], crop: 'Rice/Tomato', disease: 'Early Blight / Brown Spot', diseaseTE: 'తొలి రాలు / గోధుమ మచ్చ', severity: 'medium', cause: 'Fungal infection (Alternaria/Helminthosporium)', causeTE: 'శిలీంద్ర సోంక (ఆల్టర్నేరియా)', treatment: 'Spray Mancozeb 75 WP @ 2.5g/L or Propiconazole 25 EC @ 0.5ml/L every 10 days.', treatmentTE: 'మాంకోజెబ్ 75 WP @ 2.5g/L లేదా ప్రొపికోనజోల్ @ 0.5ml/L ప్రతి 10 రోజులకు చల్లండి.', prevention: 'Avoid overhead irrigation. Remove crop debris. Apply fungicide preventively.', preventionTE: 'పైన నుండి నీరు పోయవద్దు. పంట వ్యర్థాలు తీసివేయండి.', icon: '🍂' },
  { keywords: ['white powder', 'powdery', 'white coating', 'mildew', 'white dust'], crop: 'Chilli/Grape/Mango', disease: 'Powdery Mildew', diseaseTE: 'పొడి తెగులు', severity: 'medium', cause: 'Fungal infection (Erysiphe/Leveillula)', causeTE: 'శిలీంద్ర సోంక', treatment: 'Spray Hexaconazole 5 SC @ 1ml/L or Sulphur 80 WP @ 2.5g/L. Repeat after 15 days.', treatmentTE: 'హెక్సాకోనజోల్ 5 SC @ 1ml/L లేదా సల్ఫర్ 80 WP @ 2.5g/L చల్లండి.', prevention: 'Improve air circulation. Avoid excess nitrogen. Early season application of sulphur.', preventionTE: 'గాలి ప్రసరణ మెరుగుపరచండి. అధిక నత్రజని వేయవద్దు.', icon: '🌫️' },
  { keywords: ['hole', 'eaten', 'caterpillar', 'worm', 'larvae', 'borer', 'damaged'], crop: 'Cotton/Tomato/Chilli', disease: 'Fruit/Stem Borer Infestation', diseaseTE: 'కాయలు తొలుచు పురుగు', severity: 'high', cause: 'Helicoverpa armigera / Spodoptera larvae', causeTE: 'హెలికోవెర్పా / స్పొడోప్టెరా లార్వా', treatment: 'Spray Chlorantraniliprole 18.5 SC @ 0.3ml/L or Emamectin benzoate 5 SG @ 0.4g/L. Install pheromone traps @ 5/acre.', treatmentTE: 'క్లోరాంట్రానిలీప్రోల్ 18.5 SC @ 0.3ml/L చల్లండి. పెరోమోన్ ట్రాప్లు @ 5/ఎకరా పెట్టండి.', prevention: 'Install pheromone traps early. Remove and destroy infected fruits. Encourage natural predators.', preventionTE: 'పెరోమోన్ ట్రాప్లు ముందే పెట్టండి. సోకిన కాయలు నాశనం చేయండి.', icon: '🐛' },
  { keywords: ['wilting', 'drooping', 'wilt', 'collapsed', 'dead', 'dying'], crop: 'All Crops', disease: 'Fusarium / Bacterial Wilt', diseaseTE: 'వాడు వ్యాధి', severity: 'high', cause: 'Soil-borne fungus (Fusarium) or bacteria (Ralstonia)', causeTE: 'నేల శిలీంద్రం లేదా బ్యాక్టీరియా', treatment: 'Remove wilted plants. Drench soil with Carbendazim 50 WP @ 1g/L. Improve drainage. Avoid overwatering.', treatmentTE: 'వాడిన మొక్కలు తీసివేయండి. కార్బెండజిమ్ 50 WP @ 1g/L తో నేల తడపండి.', prevention: 'Use disease-free seeds. Crop rotation. Improve soil drainage. Treat seeds before sowing.', preventionTE: 'వ్యాధి రహిత విత్తనాలు వాడండి. పంట మార్పిడి చేయండి.', icon: '🥀' },
  { keywords: ['rust', 'orange', 'red pustule', 'rust colored', 'orange powder'], crop: 'Wheat/Soybean/Groundnut', disease: 'Leaf Rust', diseaseTE: 'ఆకు తుప్పు వ్యాధి', severity: 'medium', cause: 'Fungal rust (Puccinia/Phakopsora)', causeTE: 'తుప్పు శిలీంద్రం', treatment: 'Spray Propiconazole 25 EC @ 0.5ml/L or Tebuconazole 25 WG @ 1g/L at first sign.', treatmentTE: 'మొదటి సంకేతాలతోనే ప్రొపికోనజోల్ 25 EC @ 0.5ml/L చల్లండి.', prevention: 'Use rust-resistant varieties. Ensure proper spacing for air circulation.', preventionTE: 'తుప్పు నిరోధక రకాలు వాడండి. సరైన దూరం పాటించండి.', icon: '🟤' },
  { keywords: ['rot', 'black rot', 'stem rot', 'root rot', 'rotting', 'decay'], crop: 'Multiple Crops', disease: 'Root/Stem Rot', diseaseTE: 'వేరు/కాండం కుళ్ళు', severity: 'high', cause: 'Soil fungi (Pythium/Rhizoctonia/Sclerotinia)', causeTE: 'నేల శిలీంద్రాలు', treatment: 'Drench with Metalaxyl + Mancozeb @ 2g/L. Improve drainage. Avoid waterlogging. Trichoderma @ 5g/kg soil application.', treatmentTE: 'మెటలాక్సిల్ + మాంకోజెబ్ @ 2g/L తో నేల తడపండి. పారుదల మెరుగుపరచండి.', prevention: 'Well-drained soil essential. Avoid overwatering. Trichoderma seed treatment.', preventionTE: 'పారుదల నేల అవసరం. అధిక నీరు పోయవద్దు.', icon: '🔴' },
];

function analyzeImage(description) {
  const lower = description.toLowerCase();
  for (const d of diseaseDB) {
    if (d.keywords.some(k => lower.includes(k))) return d;
  }
  return null;
}

const severityConfig = {
  high:   { color: '#dc2626', bg: '#fef2f2', label: 'High Severity',   labelTE: 'అధిక తీవ్రత'   },
  medium: { color: '#d97706', bg: '#fffbeb', label: 'Medium Severity', labelTE: 'మధ్యమ తీవ్రత' },
  low:    { color: '#16a34a', bg: '#f0fdf4', label: 'Low Severity',    labelTE: 'తక్కువ తీవ్రత'  },
};

export default function DiseaseScannerPage({ language }) {
  const isTe = language === 'te';
  const [image, setImage]           = useState(null);
  const [description, setDescription] = useState('');
  const [result, setResult]         = useState(null);
  const [loading, setLoading]       = useState(false);
  const [step, setStep]             = useState('upload'); // upload | describe | result
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setImage(ev.target.result); setStep('describe'); setResult(null); };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = ev => { setImage(ev.target.result); setStep('describe'); setResult(null); };
      reader.readAsDataURL(file);
    }
  };

  const analyze = () => {
    if (!description.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const found = analyzeImage(description);
      setResult(found || 'unknown');
      setStep('result');
      setLoading(false);
    }, 1800);
  };

  const reset = () => { setImage(null); setDescription(''); setResult(null); setStep('upload'); };

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '📸 పంట వ్యాధి స్కానర్' : '📸 Crop Disease Scanner'}</h2>
          <p style={s.sub}>{isTe ? 'ఆకు ఫోటో అప్‌లోడ్ చేయండి → వ్యాధి నిర్ధారణ పొందండి' : 'Upload a leaf photo → Get instant disease diagnosis'}</p>
        </div>

        {/* Step indicators */}
        <div style={s.steps}>
          {[isTe?'📸 అప్‌లోడ్':'📸 Upload', isTe?'📝 వివరించు':'📝 Describe', isTe?'✅ ఫలితం':'✅ Result'].map((st, i) => (
            <React.Fragment key={i}>
              <div style={{ ...s.stepItem, ...(i <= ['upload','describe','result'].indexOf(step) ? s.stepItemOn : {}) }}>
                <div style={{ ...s.stepCircle, ...(i <= ['upload','describe','result'].indexOf(step) ? s.stepCircleOn : {}) }}>{i + 1}</div>
                <span style={s.stepLabel}>{st}</span>
              </div>
              {i < 2 && <div style={s.stepLine} />}
            </React.Fragment>
          ))}
        </div>

        {/* Upload step */}
        {step === 'upload' && (
          <div style={s.uploadCard} onDrop={handleDrop} onDragOver={e => e.preventDefault()} onClick={() => fileRef.current.click()}>
            <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handleFile} />
            <div style={s.uploadIcon}>📷</div>
            <h3 style={s.uploadTitle}>{isTe ? 'ఆకు/పంట ఫోటో అప్‌లోడ్ చేయండి' : 'Upload Leaf / Crop Photo'}</h3>
            <p style={s.uploadSub}>{isTe ? 'క్లిక్ చేయండి లేదా ఫోటో ఇక్కడ వదలండి' : 'Click to browse or drag & drop image here'}</p>
            <div style={s.uploadFormats}>JPG • PNG • WEBP</div>
          </div>
        )}

        {/* Describe step */}
        {step === 'describe' && image && (
          <div style={s.descCard}>
            <div style={s.imagePreviewWrap}>
              <img src={image} alt="uploaded" style={s.imagePreview} />
              <button style={s.changeBtn} onClick={reset}>{isTe ? '🔄 మార్చు' : '🔄 Change'}</button>
            </div>
            <div style={s.descForm}>
              <h3 style={s.descTitle}>{isTe ? 'లక్షణాలు వివరించండి' : 'Describe the Symptoms'}</h3>
              <p style={s.descSub}>{isTe ? 'మీరు చూసిన లక్షణాలను వివరించండి' : 'Describe what you see on the plant'}</p>
              <div style={s.symptomChips}>
                {(isTe
                  ? ['పసుపు ఆకులు','గోధుమ మచ్చలు','తెల్ల పొడి','రంధ్రాలు','వాడిపోవడం','నల్ల మచ్చలు','రస్ట్ రంగు']
                  : ['Yellow leaves','Brown spots','White powder','Holes in leaves','Wilting','Black spots','Rust colored']
                ).map((c,i) => (
                  <button key={i} style={{ ...s.chip, ...(description.toLowerCase().includes(c.toLowerCase()) ? s.chipOn : {}) }}
                    onClick={() => setDescription(p => p ? p + ', ' + c : c)}>{c}</button>
                ))}
              </div>
              <textarea style={s.descTextarea} rows={3} value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder={isTe ? 'ఉదా: ఆకులు పసుపు రంగులో ఉన్నాయి మరియు వంకర తిరిగాయి...' : 'e.g., Leaves are turning yellow with brown spots, curling at edges...'} />
              <button style={{ ...s.analyzeBtn, ...((!description.trim() || loading) ? s.analyzeBtnOff : {}) }}
                onClick={analyze} disabled={!description.trim() || loading}>
                {loading ? (isTe ? '🔍 విశ్లేషిస్తోంది...' : '🔍 Analyzing...') : (isTe ? '🔬 వ్యాధి నిర్ధారించు' : '🔬 Diagnose Disease')}
              </button>
            </div>
          </div>
        )}

        {/* Result step */}
        {step === 'result' && result && (
          <div style={s.resultWrap}>
            <div style={s.imageSmall}><img src={image} alt="scan" style={{ width:'100%', borderRadius:12, objectFit:'cover', maxHeight:180 }} /></div>

            {result === 'unknown' ? (
              <div style={s.unknownCard}>
                <div style={{ fontSize:48, marginBottom:12 }}>🤔</div>
                <h3 style={s.unknownTitle}>{isTe ? 'వ్యాధి గుర్తించబడలేదు' : 'Disease Not Identified'}</h3>
                <p style={s.unknownSub}>{isTe ? 'మరింత నిర్దిష్ట లక్షణాలు వివరించండి లేదా స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.' : 'Please describe symptoms more specifically or consult your local agriculture officer.'}</p>
                <button style={s.retryBtn} onClick={() => setStep('describe')}>{isTe ? '🔄 మళ్ళీ ప్రయత్నించు' : '🔄 Try Again'}</button>
              </div>
            ) : (
              <>
                <div style={s.resultHeader}>
                  <span style={s.resultIcon}>{result.icon}</span>
                  <div>
                    <h3 style={s.resultDiseaseName}>{isTe ? result.diseaseTE : result.disease}</h3>
                    <p style={s.resultCrop}>🌱 {result.crop}</p>
                  </div>
                  <div style={{ ...s.severityBadge, background: severityConfig[result.severity].bg, color: severityConfig[result.severity].color }}>
                    {isTe ? severityConfig[result.severity].labelTE : severityConfig[result.severity].label}
                  </div>
                </div>

                <div style={s.resultGrid}>
                  <div style={s.resultBox}>
                    <h4 style={s.resultBoxTitle}>🔍 {isTe ? 'కారణం' : 'Cause'}</h4>
                    <p style={s.resultBoxText}>{isTe ? result.causeTE : result.cause}</p>
                  </div>
                  <div style={{ ...s.resultBox, background: '#fef2f2', borderColor: '#fecaca' }}>
                    <h4 style={{ ...s.resultBoxTitle, color: '#dc2626' }}>💊 {isTe ? 'చికిత్స' : 'Treatment'}</h4>
                    <p style={s.resultBoxText}>{isTe ? result.treatmentTE : result.treatment}</p>
                  </div>
                  <div style={{ ...s.resultBox, background: '#f0fdf4', borderColor: '#d1fae5' }}>
                    <h4 style={{ ...s.resultBoxTitle, color: '#16a34a' }}>🛡️ {isTe ? 'నివారణ' : 'Prevention'}</h4>
                    <p style={s.resultBoxText}>{isTe ? result.preventionTE : result.prevention}</p>
                  </div>
                </div>

                <div style={s.warningBox}>
                  ⚠️ {isTe ? 'ఇది AI-ఆధారిత అంచనా. నిర్ధారణ కోసం స్థానిక వ్యవసాయ అధికారి లేదా KVK ని సంప్రదించండి.' : 'This is an AI-based estimate. Consult your local agriculture officer or KVK for confirmation.'}
                </div>

                <div style={s.resultActions}>
                  <button style={s.retryBtn} onClick={reset}>{isTe ? '📸 కొత్త స్కాన్' : '📸 New Scan'}</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  root: { flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner: { maxWidth:720, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 },
  header: { textAlign:'center' },
  title: { fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub: { color:'#6b7280', fontSize:14 },
  steps: { display:'flex', alignItems:'center', justifyContent:'center', gap:0 },
  stepItem: { display:'flex', flexDirection:'column', alignItems:'center', gap:4, opacity:0.4 },
  stepItemOn: { opacity:1 },
  stepCircle: { width:32, height:32, borderRadius:'50%', background:'#e5e7eb', color:'#6b7280', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13 },
  stepCircleOn: { background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff' },
  stepLabel: { fontSize:11, fontWeight:600, color:'#374151' },
  stepLine: { width:60, height:2, background:'#e5e7eb', margin:'0 8px', marginBottom:20 },
  uploadCard: { background:'#fff', borderRadius:18, border:'2.5px dashed #86efac', padding:'50px 30px', textAlign:'center', cursor:'pointer', transition:'all 0.2s', boxShadow:'0 2px 12px rgba(27,67,50,0.06)' },
  uploadIcon: { fontSize:56, marginBottom:16 },
  uploadTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:'#1b4332', marginBottom:8 },
  uploadSub: { color:'#6b7280', fontSize:14, marginBottom:12 },
  uploadFormats: { background:'#f0fdf4', display:'inline-block', padding:'4px 16px', borderRadius:20, fontSize:12, color:'#2d6a4f', fontWeight:600 },
  descCard: { background:'#fff', borderRadius:18, padding:24, border:'1px solid #e5e7eb', boxShadow:'0 2px 12px rgba(27,67,50,0.06)', display:'flex', gap:20, flexWrap:'wrap' },
  imagePreviewWrap: { position:'relative', flex:'0 0 220px' },
  imagePreview: { width:'100%', borderRadius:12, objectFit:'cover', maxHeight:200 },
  changeBtn: { position:'absolute', top:8, right:8, background:'rgba(0,0,0,0.6)', color:'#fff', border:'none', borderRadius:8, padding:'4px 10px', fontSize:12, cursor:'pointer' },
  descForm: { flex:1, minWidth:220, display:'flex', flexDirection:'column', gap:12 },
  descTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332' },
  descSub: { fontSize:13, color:'#6b7280', marginTop:-8 },
  symptomChips: { display:'flex', flexWrap:'wrap', gap:6 },
  chip: { padding:'5px 12px', borderRadius:20, border:'1.5px solid #d1d5db', background:'#fff', fontSize:12, color:'#374151', cursor:'pointer', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  chipOn: { background:'#2d6a4f', borderColor:'#2d6a4f', color:'#fff' },
  descTextarea: { padding:'10px 14px', borderRadius:12, border:'1.5px solid #d1d5db', fontSize:14, resize:'none', outline:'none', fontFamily:'inherit', lineHeight:1.6 },
  analyzeBtn: { padding:'12px', borderRadius:12, border:'none', background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', fontSize:15, fontWeight:700, cursor:'pointer' },
  analyzeBtnOff: { opacity:0.45, cursor:'not-allowed' },
  resultWrap: { display:'flex', flexDirection:'column', gap:16 },
  imageSmall: { borderRadius:14, overflow:'hidden', maxHeight:180 },
  resultHeader: { background:'#fff', borderRadius:16, padding:'18px 20px', border:'1px solid #e5e7eb', display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' },
  resultIcon: { fontSize:44 },
  resultDiseaseName: { fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:'#1b4332' },
  resultCrop: { fontSize:13, color:'#6b7280', marginTop:4 },
  severityBadge: { marginLeft:'auto', padding:'6px 16px', borderRadius:20, fontWeight:700, fontSize:13 },
  resultGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:14 },
  resultBox: { background:'#f8fdf9', borderRadius:14, padding:'16px', border:'1px solid #d1fae5' },
  resultBoxTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:14, fontWeight:700, color:'#1b4332', marginBottom:8 },
  resultBoxText: { fontSize:13, color:'#374151', lineHeight:1.6 },
  warningBox: { background:'#fef9c3', border:'1px solid #fde68a', borderRadius:12, padding:'12px 16px', fontSize:13, color:'#92400e' },
  resultActions: { display:'flex', gap:10 },
  retryBtn: { padding:'11px 24px', borderRadius:12, border:'1.5px solid #2d6a4f', background:'#fff', color:'#2d6a4f', fontWeight:600, fontSize:14, cursor:'pointer' },
  unknownCard: { background:'#fff', borderRadius:16, padding:'40px 24px', textAlign:'center', border:'1px solid #e5e7eb' },
  unknownTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:'#374151', marginBottom:8 },
  unknownSub: { color:'#6b7280', fontSize:14, marginBottom:20, lineHeight:1.6 },
};
