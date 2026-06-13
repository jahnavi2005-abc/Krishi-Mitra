import React, { useState } from 'react';

const rotationDB = {
  'Rice (Paddy)': {
    nameTE: 'వరి', icon: '🌾', season: 'kharif',
    next: [
      { crop:'Groundnut',    cropTE:'వేరుశనగ',    icon:'🥜', season:'rabi',   score:95, reason:'Groundnut fixes nitrogen in soil depleted by rice. Excellent rotation.', reasonTE:'వేరుశనగ వరి తర్వాత నేలలో నత్రజని పెంచుతుంది. అద్భుతమైన మార్పిడి.' },
      { crop:'Wheat',        cropTE:'గోధుమ',      icon:'🌾', season:'rabi',   score:90, reason:'Wheat uses different nutrients. Reduces disease carry-over from rice.', reasonTE:'గోధుమ వేరే పోషకాలు వాడుతుంది. వరి వ్యాధులు తగ్గిస్తుంది.' },
      { crop:'Mustard',      cropTE:'ఆవాలు',      icon:'🌿', season:'rabi',   score:85, reason:'Mustard improves soil structure and suppresses weeds effectively.', reasonTE:'ఆవాలు నేల నిర్మాణం మెరుగుపరచి కలుపు మొక్కలను అదుపు చేస్తుంది.' },
      { crop:'Onion',        cropTE:'ఉల్లిపాయ',   icon:'🧅', season:'rabi',   score:80, reason:'High value crop after rice. Different root depth minimizes competition.', reasonTE:'వరి తర్వాత అధిక విలువ పంట. వేర్వేరు వేరు లోతు పోటీ తగ్గిస్తుంది.' },
      { crop:'Lentil',       cropTE:'మసూర్',      icon:'🫘', season:'rabi',   score:88, reason:'Legume fixes nitrogen, improving fertility for next kharif season.', reasonTE:'పప్పు దినుసు నత్రజని స్థిరీకరిస్తుంది, తదుపరి ఖరీఫ్ కు సారం పెంచుతుంది.' },
    ],
    avoid: ['Rice (Paddy)', 'Sugarcane'],
    avoidTE: ['వరి', 'చెరకు'],
    avoidReason: 'Continuous rice causes zinc deficiency, pest buildup and yield decline.',
    avoidReasonTE: 'నిరంతర వరి సాగు జింక్ లోపం, పురుగుల పెరుగుదల మరియు దిగుబడి తగ్గుదలకు కారణమవుతుంది.',
  },
  'Cotton': {
    nameTE: 'పత్తి', icon: '🌿', season: 'kharif',
    next: [
      { crop:'Wheat',        cropTE:'గోధుమ',       icon:'🌾', season:'rabi',   score:92, reason:'Wheat breaks cotton pest cycle. Excellent nitrogen utilization.', reasonTE:'గోధుమ పత్తి పురుగుల చక్రాన్ని తెంచుతుంది. మంచి నత్రజని వినియోగం.' },
      { crop:'Mustard',      cropTE:'ఆవాలు',       icon:'🌿', season:'rabi',   score:88, reason:'Fast growing mustard maximizes land use in rabi season.', reasonTE:'వేగంగా పెరిగే ఆవాలు రబీ సీజన్‌లో భూమిని గరిష్టంగా ఉపయోగిస్తాయి.' },
      { crop:'Chickpea',     cropTE:'శనగలు',       icon:'🫘', season:'rabi',   score:90, reason:'Fixes nitrogen after cotton heavy feeding. Improves soil health.', reasonTE:'పత్తి తర్వాత నత్రజని స్థిరీకరిస్తుంది. నేల ఆరోగ్యం మెరుగుపరుస్తుంది.' },
      { crop:'Sunflower',    cropTE:'పొద్దుతిరుగుడు',icon:'🌻',season:'rabi',  score:82, reason:'Deep roots break hardpan. Good market value in rabi season.', reasonTE:'లోతైన వేర్లు కఠిన పొర తెంచుతాయి. రబీ సీజన్‌లో మంచి మార్కెట్ విలువ.' },
      { crop:'Sorghum',      cropTE:'జొన్న',       icon:'🌱', season:'kharif', score:78, reason:'Drought-tolerant alternative that rests cotton land.', reasonTE:'కరువు తట్టుకునే పత్తి భూమికి విశ్రాంతి ఇచ్చే పర్యాయం.' },
    ],
    avoid: ['Cotton', 'Okra (Bhindi)'],
    avoidTE: ['పత్తి', 'బెండకాయ'],
    avoidReason: 'Cotton after cotton causes severe bollworm buildup. Okra shares same pests.',
    avoidReasonTE: 'పత్తి తర్వాత పత్తి వేయడం వల్ల బొల్వార్మ్ తీవ్రంగా పెరుగుతుంది.',
  },
  'Tomato': {
    nameTE: 'టమాటా', icon: '🍅', season: 'rabi',
    next: [
      { crop:'Maize (Corn)',  cropTE:'మొక్కజొన్న',  icon:'🌽', season:'kharif', score:93, reason:'Maize breaks solanaceous disease cycle. High income crop.', reasonTE:'మొక్కజొన్న నైట్‌షేడ్ వ్యాధి చక్రాన్ని తెంచుతుంది.' },
      { crop:'Groundnut',    cropTE:'వేరుశనగ',     icon:'🥜', season:'kharif', score:90, reason:'Legume replenishes nitrogen heavily consumed by tomatoes.', reasonTE:'పప్పు దినుసు టమాటాలు వాడిన నత్రజని తిరిగి నింపుతుంది.' },
      { crop:'Rice (Paddy)', cropTE:'వరి',          icon:'🌾', season:'kharif', score:85, reason:'Flooding in rice kills most tomato soil pathogens.', reasonTE:'వరి పొలంలో నీరు టమాటా నేల వ్యాధికారకాలను చంపుతుంది.' },
      { crop:'Okra (Bhindi)', cropTE:'బెండకాయ',    icon:'🥬', season:'kharif', score:80, reason:'Different pest profile reduces disease pressure significantly.', reasonTE:'వేరే పురుగు ప్రొఫైల్ వ్యాధి ఒత్తిడిని తగ్గిస్తుంది.' },
    ],
    avoid: ['Tomato', 'Chilli', 'Potato', 'Brinjal'],
    avoidTE: ['టమాటా', 'మిర్చి', 'బంగాళాదుంప', 'వంగ'],
    avoidReason: 'All solanaceous crops share diseases. Avoid rotating within same family.',
    avoidReasonTE: 'అన్ని నైట్‌షేడ్ పంటలు వ్యాధులు పంచుకుంటాయి. అదే కుటుంబంలో మార్పిడి చేయవద్దు.',
  },
  'Chilli': {
    nameTE: 'మిర్చి', icon: '🌶️', season: 'kharif',
    next: [
      { crop:'Maize (Corn)',  cropTE:'మొక్కజొన్న',  icon:'🌽', season:'kharif', score:95, reason:'Best break crop for chilli. Completely different pest spectrum.', reasonTE:'మిర్చికి అత్యుత్తమ విరామ పంట. పూర్తిగా వేరే పురుగు స్పెక్ట్రమ్.' },
      { crop:'Groundnut',    cropTE:'వేరుశనగ',     icon:'🥜', season:'kharif', score:90, reason:'Replenishes soil nutrients. Reduces wilt and root rot incidence.', reasonTE:'నేల పోషకాలు తిరిగి నింపుతుంది. వాడు మరియు వేరు కుళ్ళు తగ్గిస్తుంది.' },
      { crop:'Wheat',        cropTE:'గోధుమ',       icon:'🌾', season:'rabi',   score:85, reason:'Rabi wheat effectively breaks chilli disease cycle in soil.', reasonTE:'రబీ గోధుమ నేలలో మిర్చి వ్యాధి చక్రాన్ని తెంచుతుంది.' },
      { crop:'Onion',        cropTE:'ఉల్లిపాయ',   icon:'🧅', season:'rabi',   score:82, reason:'Alliums have natural anti-fungal properties benefiting next chilli crop.', reasonTE:'ఉల్లి జాతి పంటలు సహజ యాంటీ-ఫంగల్ లక్షణాలు కలిగి ఉంటాయి.' },
    ],
    avoid: ['Chilli', 'Tomato', 'Brinjal'],
    avoidTE: ['మిర్చి', 'టమాటా', 'వంగ'],
    avoidReason: 'Solanaceous family members share Phytophthora and virus diseases.',
    avoidReasonTE: 'నైట్‌షేడ్ కుటుంబ సభ్యులు ఫైటోఫ్తోరా మరియు వైరస్ వ్యాధులు పంచుకుంటారు.',
  },
  'Groundnut': {
    nameTE: 'వేరుశనగ', icon: '🥜', season: 'kharif',
    next: [
      { crop:'Rice (Paddy)',  cropTE:'వరి',          icon:'🌾', season:'kharif', score:94, reason:'Nitrogen fixed by groundnut greatly benefits rice yield.', reasonTE:'వేరుశనగ స్థిరీకరించిన నత్రజని వరి దిగుబడిని బాగా పెంచుతుంది.' },
      { crop:'Maize (Corn)',  cropTE:'మొక్కజొన్న',  icon:'🌽', season:'kharif', score:90, reason:'Maize utilizes residual nitrogen from groundnut. High returns.', reasonTE:'మొక్కజొన్న వేరుశనగ నత్రజనిని వినియోగిస్తుంది. అధిక లాభాలు.' },
      { crop:'Chilli',       cropTE:'మిర్చి',        icon:'🌶️',season:'kharif', score:85, reason:'Improved soil fertility benefits the nutrient-hungry chilli crop.', reasonTE:'మెరుగైన నేల సారం పోషకాలు అవసరమయ్యే మిర్చికి మేలు చేస్తుంది.' },
      { crop:'Cotton',       cropTE:'పత్తి',         icon:'🌿', season:'kharif', score:88, reason:'Groundnut-cotton rotation is traditional and highly effective in AP.', reasonTE:'వేరుశనగ-పత్తి మార్పిడి AP లో సంప్రదాయమైనది మరియు చాలా ప్రభావవంతమైనది.' },
    ],
    avoid: ['Groundnut', 'Soybean'],
    avoidTE: ['వేరుశనగ', 'సోయా బీన్'],
    avoidReason: 'Continuous groundnut causes Tikka disease and aflatoxin buildup in soil.',
    avoidReasonTE: 'నిరంతర వేరుశనగ సాగు టిక్కా వ్యాధి మరియు ఆఫ్లాటాక్సిన్ నేలలో పెరుగుదలకు కారణమవుతుంది.',
  },
  'Maize (Corn)': {
    nameTE: 'మొక్కజొన్న', icon: '🌽', season: 'kharif',
    next: [
      { crop:'Chickpea',     cropTE:'శనగలు',       icon:'🫘', season:'rabi',   score:94, reason:'Chickpea fixes nitrogen depleted by maize. Perfect sequence.', reasonTE:'శనగలు మొక్కజొన్న వాడిన నత్రజని స్థిరీకరిస్తాయి. పరిపూర్ణ క్రమం.' },
      { crop:'Wheat',        cropTE:'గోధుమ',       icon:'🌾', season:'rabi',   score:88, reason:'Classic maize-wheat rotation. Widely practiced in India.', reasonTE:'క్లాసిక్ మొక్కజొన్న-గోధుమ మార్పిడి. భారతదేశంలో విస్తారంగా ఆచరించబడుతోంది.' },
      { crop:'Groundnut',    cropTE:'వేరుశనగ',     icon:'🥜', season:'kharif', score:85, reason:'Groundnut in next kharif restores soil fertility effectively.', reasonTE:'తదుపరి ఖరీఫ్ లో వేరుశనగ నేల సారాన్ని సమర్థంగా పునరుద్ధరిస్తుంది.' },
      { crop:'Soybean',      cropTE:'సోయా బీన్',   icon:'🫘', season:'kharif', score:82, reason:'Soybean improves soil structure after heavy maize feeding.', reasonTE:'సోయా బీన్ మొక్కజొన్న తర్వాత నేల నిర్మాణం మెరుగుపరుస్తుంది.' },
    ],
    avoid: ['Maize (Corn)'],
    avoidTE: ['మొక్కజొన్న'],
    avoidReason: 'Continuous maize causes Fall Army Worm buildup and soil compaction.',
    avoidReasonTE: 'నిరంతర మొక్కజొన్న FAW పెరుగుదల మరియు నేల అదనపు సంకోచానికి కారణమవుతుంది.',
  },
};

const scoreColor = s => s >= 90 ? '#16a34a' : s >= 80 ? '#d97706' : '#6b7280';
const scoreBg    = s => s >= 90 ? '#d1fae5' : s >= 80 ? '#fef9c3' : '#f3f4f6';
const scoreLabel = (s, isTe) => s >= 90 ? (isTe?'అద్భుతం':'Excellent') : s >= 80 ? (isTe?'మంచిది':'Good') : (isTe?'సరైనది':'Fair');

export default function CropRotationPage({ language }) {
  const isTe = language === 'te';
  const [lastCrop, setLastCrop] = useState('Rice (Paddy)');
  const [step, setStep] = useState(1);
  const rotation = rotationDB[lastCrop];

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '🔄 పంట మార్పిడి ప్లానర్' : '🔄 Crop Rotation Planner'}</h2>
          <p style={s.sub}>{isTe ? 'గత సీజన్ పంట ఎంచుకోండి → తదుపరి పంటకు AI సూచనలు పొందండి' : 'Select last season\'s crop → Get AI recommendations for next crop'}</p>
        </div>

        {/* Why rotate banner */}
        <div style={s.whyBanner}>
          <div style={s.whyGrid}>
            {[
              { icon:'🌱', en:'Improve soil fertility', te:'నేల సారం పెరుగుతుంది' },
              { icon:'🐛', en:'Break pest cycles',      te:'పురుగుల చక్రం తెగుతుంది' },
              { icon:'💰', en:'Higher profits',         te:'ఎక్కువ లాభాలు' },
              { icon:'💧', en:'Better water use',       te:'నీటి వాడకం మెరుగవుతుంది' },
            ].map((w,i) => (
              <div key={i} style={s.whyItem}>
                <span style={s.whyIcon}>{w.icon}</span>
                <span style={s.whyText}>{isTe ? w.te : w.en}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1 — Select last crop */}
        <div style={s.stepCard}>
          <div style={s.stepHeader}>
            <div style={s.stepNum}>1</div>
            <h3 style={s.stepTitle}>{isTe ? 'గత సీజన్ మీరు వేసిన పంట ఏది?' : 'What crop did you grow last season?'}</h3>
          </div>
          <div style={s.cropGrid}>
            {Object.entries(rotationDB).map(([key, val]) => (
              <button key={key} style={{ ...s.cropChip, ...(lastCrop===key ? { ...s.cropChipOn, background: '#d8f3dc', borderColor: '#2d6a4f' } : {}) }}
                onClick={() => { setLastCrop(key); setStep(2); }}>
                <span style={s.cropChipIcon}>{val.icon}</span>
                <span style={s.cropChipName}>{isTe ? val.nameTE : key.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 — Recommendations */}
        {step >= 2 && rotation && (
          <>
            <div style={s.selectedBanner}>
              <span style={s.selectedIcon}>{rotation.icon}</span>
              <div>
                <div style={s.selectedTitle}>{isTe ? 'మీరు వేసిన పంట:' : 'Last crop grown:'} <strong>{isTe ? rotation.nameTE : lastCrop}</strong></div>
                <div style={s.selectedSub}>{isTe ? `${rotation.season} సీజన్` : `${rotation.season} season`}</div>
              </div>
              <div style={s.stepNum2}>2</div>
            </div>

            <h3 style={s.recTitle}>✅ {isTe ? 'సూచించిన తదుపరి పంటలు:' : 'Recommended Next Crops:'}</h3>
            <div style={s.recGrid}>
              {rotation.next.map((r,i) => (
                <div key={i} style={s.recCard}>
                  <div style={s.recCardTop}>
                    <span style={s.recIcon}>{r.icon}</span>
                    <div style={s.recInfo}>
                      <div style={s.recName}>{isTe ? r.cropTE : r.crop}</div>
                      <div style={s.recSeason}>{r.season} season</div>
                    </div>
                    <div style={s.scoreWrap}>
                      <div style={{ ...s.scoreBadge, background: scoreBg(r.score), color: scoreColor(r.score) }}>
                        {r.score}% — {scoreLabel(r.score, isTe)}
                      </div>
                    </div>
                  </div>
                  <div style={s.scoreBar}>
                    <div style={{ ...s.scoreBarFill, width:`${r.score}%`, background: scoreColor(r.score) }} />
                  </div>
                  <p style={s.recReason}>{isTe ? r.reasonTE : r.reason}</p>
                </div>
              ))}
            </div>

            {/* Avoid section */}
            <div style={s.avoidCard}>
              <h3 style={s.avoidTitle}>⚠️ {isTe ? 'ఇవి వేయవద్దు:' : 'Avoid These Crops:'}</h3>
              <div style={s.avoidChips}>
                {(isTe ? rotation.avoidTE : rotation.avoid).map((a,i) => (
                  <span key={i} style={s.avoidChip}>{a}</span>
                ))}
              </div>
              <p style={s.avoidReason}>{isTe ? rotation.avoidReasonTE : rotation.avoidReason}</p>
            </div>

            {/* 3-year plan */}
            <div style={s.planCard}>
              <h3 style={s.planTitle}>📅 {isTe ? '3 సంవత్సరాల పంట ప్రణాళిక' : '3-Year Rotation Plan'}</h3>
              <div style={s.planTimeline}>
                {[
                  { year: isTe?'గత సీజన్':'Last Season', crop: isTe?rotation.nameTE:lastCrop, icon: rotation.icon, color:'#d1d5db' },
                  { year: isTe?'ఈ సీజన్':'This Season',  crop: isTe?rotation.next[0].cropTE:rotation.next[0].crop, icon: rotation.next[0].icon, color:'#d8f3dc' },
                  { year: isTe?'తదుపరి సీజన్':'Next Season', crop: isTe?rotation.next[1].cropTE:rotation.next[1].crop, icon: rotation.next[1].icon, color:'#dbeafe' },
                  { year: isTe?'3వ సీజన్':'3rd Season',   crop: isTe?rotation.nameTE:lastCrop, icon: rotation.icon, color:'#fef9c3', note: isTe?'మళ్ళీ మొదలు':'Cycle restarts' },
                ].map((p,i) => (
                  <React.Fragment key={i}>
                    <div style={{ ...s.planStep, background: p.color }}>
                      <div style={s.planStepIcon}>{p.icon}</div>
                      <div style={s.planStepYear}>{p.year}</div>
                      <div style={s.planStepCrop}>{p.crop}</div>
                      {p.note && <div style={s.planNote}>{p.note}</div>}
                    </div>
                    {i < 3 && <div style={s.planArrow}>→</div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const s = {
  root:{ flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner:{ maxWidth:820, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 },
  header:{ textAlign:'center' },
  title:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub:{ color:'#6b7280', fontSize:14 },
  whyBanner:{ background:'linear-gradient(135deg,#1b4332,#2d6a4f)', borderRadius:16, padding:'18px 22px' },
  whyGrid:{ display:'flex', flexWrap:'wrap', gap:16, justifyContent:'space-around' },
  whyItem:{ display:'flex', alignItems:'center', gap:8 },
  whyIcon:{ fontSize:22 },
  whyText:{ color:'#d8f3dc', fontSize:13, fontWeight:600, fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  stepCard:{ background:'#fff', borderRadius:16, padding:'20px 22px', border:'1px solid #e5e7eb', boxShadow:'0 2px 12px rgba(27,67,50,.06)' },
  stepHeader:{ display:'flex', alignItems:'center', gap:12, marginBottom:16 },
  stepNum:{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:15, flexShrink:0 },
  stepNum2:{ marginLeft:'auto', width:28, height:28, borderRadius:'50%', background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:13 },
  stepTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332' },
  cropGrid:{ display:'flex', flexWrap:'wrap', gap:10 },
  cropChip:{ display:'flex', alignItems:'center', gap:8, padding:'10px 16px', borderRadius:12, border:'1.5px solid #e5e7eb', background:'#fafafa', cursor:'pointer', transition:'all .2s', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  cropChipOn:{ transform:'scale(1.03)' },
  cropChipIcon:{ fontSize:20 },
  cropChipName:{ fontSize:13, fontWeight:600, color:'#1b4332' },
  selectedBanner:{ background:'#f0fdf4', borderRadius:14, padding:'14px 18px', border:'1.5px solid #86efac', display:'flex', alignItems:'center', gap:14 },
  selectedIcon:{ fontSize:32 },
  selectedTitle:{ fontSize:14, color:'#374151' },
  selectedSub:{ fontSize:12, color:'#6b7280', marginTop:3 },
  recTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332' },
  recGrid:{ display:'flex', flexDirection:'column', gap:12 },
  recCard:{ background:'#fff', borderRadius:14, padding:'16px 18px', border:'1px solid #e5e7eb', boxShadow:'0 2px 8px rgba(27,67,50,.05)' },
  recCardTop:{ display:'flex', alignItems:'center', gap:12, marginBottom:10 },
  recIcon:{ fontSize:28 },
  recInfo:{ flex:1 },
  recName:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:700, color:'#1b4332', fontFamily:"'Tiro Telugu','Space Grotesk',sans-serif" },
  recSeason:{ fontSize:12, color:'#6b7280', marginTop:2, textTransform:'capitalize' },
  scoreWrap:{ },
  scoreBadge:{ padding:'5px 12px', borderRadius:20, fontSize:12, fontWeight:700 },
  scoreBar:{ height:4, background:'#f1f5f9', borderRadius:2, marginBottom:10, overflow:'hidden' },
  scoreBarFill:{ height:'100%', borderRadius:2, transition:'width .5s' },
  recReason:{ fontSize:13, color:'#374151', lineHeight:1.6, margin:0, fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  avoidCard:{ background:'#fef2f2', borderRadius:14, padding:'16px 18px', border:'1px solid #fecaca' },
  avoidTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:700, color:'#dc2626', marginBottom:10 },
  avoidChips:{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:10 },
  avoidChip:{ background:'#fff', border:'1.5px solid #fca5a5', color:'#dc2626', padding:'5px 14px', borderRadius:20, fontSize:13, fontWeight:600 },
  avoidReason:{ fontSize:13, color:'#7f1d1d', lineHeight:1.6, margin:0 },
  planCard:{ background:'#fff', borderRadius:14, padding:'18px 20px', border:'1px solid #e5e7eb' },
  planTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:700, color:'#1b4332', marginBottom:16 },
  planTimeline:{ display:'flex', alignItems:'center', flexWrap:'wrap', gap:8 },
  planStep:{ flex:'1 1 120px', borderRadius:12, padding:'14px 12px', textAlign:'center', border:'1px solid rgba(0,0,0,.06)' },
  planStepIcon:{ fontSize:28, marginBottom:6 },
  planStepYear:{ fontSize:11, color:'#6b7280', fontWeight:600, marginBottom:4 },
  planStepCrop:{ fontSize:13, fontWeight:700, color:'#1b4332', fontFamily:"'Tiro Telugu','Space Grotesk',sans-serif" },
  planNote:{ fontSize:10, color:'#2d6a4f', marginTop:4, fontStyle:'italic' },
  planArrow:{ fontSize:20, color:'#d1fae5', fontWeight:700, flexShrink:0 },
};
