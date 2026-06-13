import React, { useState, useEffect } from 'react';

const PROFILE_KEY = 'krishi_farmer_profile';

const defaultProfile = {
  name: '', phone: '', location: { district: '', state: 'Andhra Pradesh', pincode: '' },
  farmDetails: { landSize: '', landUnit: 'acres', soilType: '', primaryCrops: [], irrigationType: '' },
  preferences: { language: 'en', notifications: true },
  savedTips: [], lastUpdated: null,
};

const soilTypes = ['Black Cotton Soil','Red Loamy','Sandy Loam','Alluvial','Clay Loam'];
const soilTypesTE = ['నల్ల నేల','ఎర్ర నేల','ఇసుక నేల','ఒండ్రు నేల','బంకమట్టి'];
const irrigationTypes = ['Rainfed','Canal','Borewell','Drip','Sprinkler'];
const irrigationTypesTE = ['వర్షాధారం','కాల్వ నీరు','బోర్‌వెల్','డ్రిప్','స్ప్రింక్లర్'];
const cropOptions = ['Rice (Paddy)','Cotton','Groundnut','Chilli','Tomato','Maize (Corn)','Onion','Turmeric','Banana','Sugarcane','Soybean','Sunflower'];
const cropOptionsTE = ['వరి','పత్తి','వేరుశనగ','మిర్చి','టమాటా','మొక్కజొన్న','ఉల్లిపాయ','పసుపు','అరటి','చెరకు','సోయా బీన్','పొద్దుతిరుగుడు'];
const apDistricts = ['Chittoor','Tirupati','Nellore','Guntur','Krishna','West Godavari','East Godavari','Visakhapatnam','Vijayawada','Kurnool','Kadapa','Anantapur','Prakasam','Srikakulam'];

export default function FarmerProfilePage({ language, user, onProfileSave }) {
  const isTe = language === 'te';
  const [profile, setProfile] = useState(defaultProfile);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) { try { setProfile(JSON.parse(stored)); } catch {} }
  }, []);

  const update = (path, value) => {
    setProfile(prev => {
      const next = { ...prev };
      const keys = path.split('.');
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) { obj[keys[i]] = { ...obj[keys[i]] }; obj = obj[keys[i]]; }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
    setSaved(false);
  };

  const toggleCrop = (crop) => {
    const crops = profile.farmDetails.primaryCrops || [];
    const next = crops.includes(crop) ? crops.filter(c => c !== crop) : [...crops, crop];
    update('farmDetails.primaryCrops', next);
  };

  const saveProfile = () => {
    const toSave = { ...profile, lastUpdated: new Date().toISOString() };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(toSave));
    setProfile(toSave);
    setSaved(true);
    if (onProfileSave) onProfileSave(toSave);
    setTimeout(() => setSaved(false), 3000);
  };

  const clearProfile = () => {
    localStorage.removeItem(PROFILE_KEY);
    setProfile(defaultProfile);
  };

  const isProfileComplete = profile.name && profile.farmDetails.landSize && profile.farmDetails.soilType;

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '👨‍🌾 రైతు ప్రొఫైల్' : '👨‍🌾 Farmer Profile'}</h2>
          <p style={s.sub}>{isTe ? 'మీ వ్యక్తిగత వివరాలు సేవ్ చేయండి — AI మీకు వ్యక్తిగతీకరించిన సలహా ఇస్తుంది' : 'Save your details — AI gives personalized advice based on your farm'}</p>
        </div>

        {/* Completion bar */}
        {(() => {
          const fields = [profile.name, profile.location.district, profile.farmDetails.landSize, profile.farmDetails.soilType, profile.farmDetails.irrigationType, profile.farmDetails.primaryCrops?.length > 0];
          const done = fields.filter(Boolean).length;
          const pct = Math.round((done / fields.length) * 100);
          return (
            <div style={s.completionCard}>
              <div style={s.completionTop}>
                <span style={s.completionLabel}>{isTe ? 'ప్రొఫైల్ పూర్తి:' : 'Profile Complete:'} <strong>{pct}%</strong></span>
                {isProfileComplete && <span style={s.completeBadge}>✅ {isTe ? 'AI సిద్ధం' : 'AI Ready'}</span>}
              </div>
              <div style={s.completionBar}><div style={{ ...s.completionFill, width:`${pct}%` }} /></div>
            </div>
          );
        })()}

        {/* Tabs */}
        <div style={s.tabs}>
          {[['profile', isTe?'👤 ప్రొఫైల్':'👤 Profile'], ['memory', isTe?'🧠 AI మెమరీ':'🧠 AI Memory'], ['tips', isTe?'💡 సేవ్ చేసిన చిట్కాలు':'💡 Saved Tips']].map(([id, label]) => (
            <button key={id} style={{ ...s.tab, ...(activeTab===id ? s.tabOn : {}) }} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {/* Profile tab */}
        {activeTab === 'profile' && (
          <div style={s.formCard}>
            <Section title={isTe ? '👤 వ్యక్తిగత వివరాలు' : '👤 Personal Details'}>
              <Row>
                <Field label={isTe?'పేరు *':'Full Name *'}>
                  <input style={s.input} placeholder={isTe?'మీ పేరు':'Your name'} value={profile.name} onChange={e=>update('name',e.target.value)}/>
                </Field>
                <Field label={isTe?'ఫోన్ నంబర్':'Phone Number'}>
                  <input style={s.input} placeholder="+91 XXXXXXXXXX" value={profile.phone} onChange={e=>update('phone',e.target.value)}/>
                </Field>
              </Row>
              <Row>
                <Field label={isTe?'జిల్లా':'District'}>
                  <select style={s.select} value={profile.location.district} onChange={e=>update('location.district',e.target.value)}>
                    <option value="">{isTe?'జిల్లా ఎంచుకోండి':'Select district'}</option>
                    {apDistricts.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                </Field>
                <Field label={isTe?'పిన్‌కోడ్':'Pincode'}>
                  <input style={s.input} placeholder="517xxx" value={profile.location.pincode} onChange={e=>update('location.pincode',e.target.value)} maxLength={6}/>
                </Field>
              </Row>
            </Section>

            <Section title={isTe?'🌾 వ్యవసాయ వివరాలు':'🌾 Farm Details'}>
              <Row>
                <Field label={isTe?'భూమి పరిమాణం *':'Land Size *'}>
                  <div style={{display:'flex',gap:8}}>
                    <input style={{...s.input,flex:1}} type="number" min="0.1" step="0.1" placeholder="e.g. 2.5" value={profile.farmDetails.landSize} onChange={e=>update('farmDetails.landSize',e.target.value)}/>
                    <select style={{...s.select,width:110,flex:'none'}} value={profile.farmDetails.landUnit} onChange={e=>update('farmDetails.landUnit',e.target.value)}>
                      <option value="acres">{isTe?'ఎకరాలు':'Acres'}</option>
                      <option value="hectares">{isTe?'హెక్టార్లు':'Hectares'}</option>
                      <option value="guntas">{isTe?'గుంటలు':'Guntas'}</option>
                    </select>
                  </div>
                </Field>
                <Field label={isTe?'నేల రకం *':'Soil Type *'}>
                  <select style={s.select} value={profile.farmDetails.soilType} onChange={e=>update('farmDetails.soilType',e.target.value)}>
                    <option value="">{isTe?'నేల ఎంచుకోండి':'Select soil type'}</option>
                    {soilTypes.map((t,i)=><option key={t} value={t}>{isTe?soilTypesTE[i]:t}</option>)}
                  </select>
                </Field>
              </Row>
              <Field label={isTe?'నీటిపారుదల రకం':'Irrigation Type'}>
                <div style={s.chipGroup}>
                  {irrigationTypes.map((t,i)=>(
                    <button key={t} style={{...s.chip,...(profile.farmDetails.irrigationType===t?s.chipOn:{})}}
                      onClick={()=>update('farmDetails.irrigationType',t)}>
                      {isTe?irrigationTypesTE[i]:t}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label={isTe?'ప్రాథమిక పంటలు (బహుళ ఎంపిక)':'Primary Crops (select multiple)'}>
                <div style={s.chipGroup}>
                  {cropOptions.map((c,i)=>(
                    <button key={c} style={{...s.chip,...(profile.farmDetails.primaryCrops?.includes(c)?s.chipOn:{})}}
                      onClick={()=>toggleCrop(c)}>
                      {isTe?cropOptionsTE[i]:c.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </Field>
            </Section>

            <button style={s.saveBtn} onClick={saveProfile}>
              {saved ? (isTe?'✅ సేవ్ అయింది!':'✅ Saved!') : (isTe?'💾 ప్రొఫైల్ సేవ్ చేయండి':'💾 Save Profile')}
            </button>
          </div>
        )}

        {/* Memory tab */}
        {activeTab === 'memory' && (
          <div style={s.memCard}>
            <h3 style={s.memTitle}>🧠 {isTe?'AI మీ గురించి గుర్తుంచుకుంటుంది:':'What AI Remembers About You:'}</h3>
            {isProfileComplete ? (
              <div style={s.memGrid}>
                {[
                  { icon:'👤', label:isTe?'పేరు':'Name',              val: profile.name || '—' },
                  { icon:'📍', label:isTe?'జిల్లా':'District',         val: profile.location.district || '—' },
                  { icon:'📐', label:isTe?'భూమి':'Land',              val: profile.farmDetails.landSize ? `${profile.farmDetails.landSize} ${profile.farmDetails.landUnit}` : '—' },
                  { icon:'🌱', label:isTe?'నేల':'Soil',               val: profile.farmDetails.soilType || '—' },
                  { icon:'💧', label:isTe?'నీటిపారుదల':'Irrigation',  val: profile.farmDetails.irrigationType || '—' },
                  { icon:'🌾', label:isTe?'పంటలు':'Crops',            val: profile.farmDetails.primaryCrops?.slice(0,3).join(', ') || '—' },
                ].map((m,i)=>(
                  <div key={i} style={s.memItem}>
                    <span style={s.memIcon}>{m.icon}</span>
                    <div>
                      <div style={s.memLabel}>{m.label}</div>
                      <div style={s.memVal}>{m.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={s.memEmpty}>
                <div style={{fontSize:40,marginBottom:12}}>🤖</div>
                <p>{isTe?'ప్రొఫైల్ పూర్తి చేయండి — AI మీ నేల, భూమి, పంటల ఆధారంగా వ్యక్తిగతీకరించిన సలహా ఇస్తుంది.':'Complete your profile — AI will give personalized advice based on your soil, land & crops.'}</p>
                <button style={s.goBtn} onClick={()=>setActiveTab('profile')}>{isTe?'ప్రొఫైల్ నింపండి →':'Fill Profile →'}</button>
              </div>
            )}

            <div style={s.memHowCard}>
              <h4 style={s.memHowTitle}>💡 {isTe?'AI మెమరీ ఎలా పని చేస్తుంది?':'How AI Memory Works?'}</h4>
              <p style={s.memHowText}>{isTe?'మీరు ప్రొఫైల్ సేవ్ చేసిన తర్వాత, AI స్వయంచాలకంగా మీ నేల, భూమి పరిమాణం మరియు పంట ప్రాధాన్యతలను గుర్తుంచుకుంటుంది. తదుపరి సెషన్‌లో కూడా వ్యక్తిగతీకరించిన సలహా పొందుతారు.':'Once you save your profile, AI automatically remembers your soil type, land size & crop preferences. You get personalized advice in every session — even after browser restart.'}</p>
            </div>
          </div>
        )}

        {/* Saved tips tab */}
        {activeTab === 'tips' && (
          <div style={s.tipsCard}>
            {profile.savedTips?.length > 0 ? (
              profile.savedTips.map((tip,i)=>(
                <div key={i} style={s.tipItem}>
                  <span style={s.tipNum}>{i+1}</span>
                  <p style={s.tipText}>{tip}</p>
                </div>
              ))
            ) : (
              <div style={s.memEmpty}>
                <div style={{fontSize:40,marginBottom:12}}>📝</div>
                <p>{isTe?'ఇంకా చిట్కాలు సేవ్ చేయబడలేదు. చాట్‌లో సమాధానం పక్కన 💾 బటన్ నొక్కండి.':'No tips saved yet. Press 💾 button next to any AI response in chat to save it.'}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom:24 }}>
      <h4 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:14, fontWeight:700, color:'#1b4332', marginBottom:14, paddingBottom:8, borderBottom:'1px solid #f1f5f9' }}>{title}</h4>
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>{children}</div>
    </div>
  );
}
function Row({ children }) { return <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:14 }}>{children}</div>; }
function Field({ label, children }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
      <label style={{ fontSize:13, fontWeight:600, color:'#374151' }}>{label}</label>
      {children}
    </div>
  );
}

const s = {
  root:{ flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner:{ maxWidth:720, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 },
  header:{ textAlign:'center' },
  title:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub:{ color:'#6b7280', fontSize:14 },
  completionCard:{ background:'#fff', borderRadius:14, padding:'16px 18px', border:'1px solid #e5e7eb' },
  completionTop:{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 },
  completionLabel:{ fontSize:14, color:'#374151' },
  completeBadge:{ background:'#d8f3dc', color:'#1b4332', padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:700 },
  completionBar:{ height:8, background:'#f1f5f9', borderRadius:4, overflow:'hidden' },
  completionFill:{ height:'100%', background:'linear-gradient(90deg,#2d6a4f,#40916c)', borderRadius:4, transition:'width .5s' },
  tabs:{ display:'flex', background:'#f0fdf4', borderRadius:12, padding:4, gap:4 },
  tab:{ flex:1, padding:'10px', borderRadius:10, border:'none', background:'transparent', color:'#6b7280', fontWeight:600, fontSize:13, cursor:'pointer', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  tabOn:{ background:'#2d6a4f', color:'#fff' },
  formCard:{ background:'#fff', borderRadius:16, padding:'24px', border:'1px solid #e5e7eb', boxShadow:'0 2px 12px rgba(27,67,50,.06)' },
  input:{ padding:'11px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:14, outline:'none', fontFamily:'inherit', width:'100%' },
  select:{ padding:'11px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:14, outline:'none', background:'#fff', fontFamily:"'Tiro Telugu','DM Sans',sans-serif", width:'100%' },
  chipGroup:{ display:'flex', flexWrap:'wrap', gap:8 },
  chip:{ padding:'7px 14px', borderRadius:20, border:'1.5px solid #e5e7eb', background:'#fff', fontSize:13, fontWeight:500, cursor:'pointer', transition:'all .2s', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  chipOn:{ background:'#2d6a4f', borderColor:'#2d6a4f', color:'#fff' },
  saveBtn:{ width:'100%', padding:'14px', borderRadius:12, border:'none', background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', fontSize:15, fontWeight:700, cursor:'pointer', marginTop:8 },
  memCard:{ background:'#fff', borderRadius:16, padding:'22px', border:'1px solid #e5e7eb' },
  memTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332', marginBottom:16 },
  memGrid:{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12, marginBottom:20 },
  memItem:{ display:'flex', alignItems:'center', gap:10, background:'#f8fdf9', borderRadius:12, padding:'12px 14px', border:'1px solid #d1fae5' },
  memIcon:{ fontSize:24 },
  memLabel:{ fontSize:11, color:'#6b7280', fontWeight:600 },
  memVal:{ fontSize:14, fontWeight:700, color:'#1b4332', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  memEmpty:{ textAlign:'center', padding:'32px 20px', color:'#6b7280', fontSize:14, lineHeight:1.7 },
  goBtn:{ marginTop:14, padding:'10px 24px', borderRadius:10, border:'none', background:'#2d6a4f', color:'#fff', fontWeight:600, fontSize:14, cursor:'pointer' },
  memHowCard:{ background:'#f0fdf4', borderRadius:12, padding:'14px 16px', border:'1px solid #d1fae5', marginTop:16 },
  memHowTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:14, fontWeight:700, color:'#1b4332', marginBottom:8 },
  memHowText:{ fontSize:13, color:'#374151', lineHeight:1.7, margin:0 },
  tipsCard:{ background:'#fff', borderRadius:16, padding:'22px', border:'1px solid #e5e7eb', display:'flex', flexDirection:'column', gap:10 },
  tipItem:{ display:'flex', gap:12, background:'#f8fdf9', borderRadius:12, padding:'12px 14px', border:'1px solid #d1fae5' },
  tipNum:{ width:24, height:24, borderRadius:'50%', background:'#2d6a4f', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, flexShrink:0 },
  tipText:{ fontSize:13, color:'#374151', lineHeight:1.6, margin:0 },
};
