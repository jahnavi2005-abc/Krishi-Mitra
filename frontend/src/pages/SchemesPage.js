import React, { useState } from 'react';

const schemes = [
  {
    id: 1, icon: '💰', name: 'PM-KISAN', nameTE: 'PM-కిసాన్',
    ministry: 'Ministry of Agriculture', ministryTE: 'వ్యవసాయ మంత్రిత్వ శాఖ',
    benefit: '₹6,000/year (₹2,000 per installment, 3 times/year)', benefitTE: '₹6,000/సంవత్సరం (₹2,000 × 3 వాయిదాలు)',
    eligibility: 'All small & marginal farmers with less than 2 hectares land', eligibilityTE: '2 హెక్టార్ల కంటే తక్కువ భూమి కలిగిన చిన్న రైతులు',
    documents: ['Aadhaar Card', 'Land Records (Patta)', 'Bank Account', 'Mobile Number'], documentsTE: ['ఆధార్ కార్డు', 'భూమి రికార్డులు (పట్టా)', 'బ్యాంక్ ఖాతా', 'మొబైల్ నంబర్'],
    howToApply: 'Apply at pmkisan.gov.in or visit your nearest CSC center or agriculture office', howToApplyTE: 'pmkisan.gov.in లో దరఖాస్తు చేయండి లేదా CSC కేంద్రానికి వెళ్ళండి',
    url: 'https://pmkisan.gov.in', color: '#d1fae5', badge: 'Central Scheme', badgeTE: 'కేంద్ర పథకం'
  },
  {
    id: 2, icon: '🛡️', name: 'PMFBY (Crop Insurance)', nameTE: 'PMFBY (పంట బీమా)',
    ministry: 'Ministry of Agriculture', ministryTE: 'వ్యవసాయ మంత్రిత్వ శాఖ',
    benefit: 'Up to full crop loss compensation. Premium: 2% Kharif, 1.5% Rabi', benefitTE: 'పూర్తి పంట నష్టం పరిహారం. ప్రీమియం: 2% ఖరీఫ్, 1.5% రబీ',
    eligibility: 'All farmers growing notified crops in notified areas', eligibilityTE: 'నిర్ణీత ప్రాంతాల్లో నోటిఫైడ్ పంటలు పండించే రైతులు',
    documents: ['Land records', 'Sowing certificate', 'Bank account', 'Aadhaar'], documentsTE: ['భూమి రికార్డులు', 'విత్తన ధృవపత్రం', 'బ్యాంక్ ఖాతా', 'ఆధార్'],
    howToApply: 'Apply through bank, CSC, insurance company or pmfby.gov.in', howToApplyTE: 'బ్యాంక్, CSC, బీమా కంపెనీ లేదా pmfby.gov.in ద్వారా దరఖాస్తు చేయండి',
    url: 'https://pmfby.gov.in', color: '#dbeafe', badge: 'Insurance', badgeTE: 'బీమా'
  },
  {
    id: 3, icon: '💧', name: 'PM Krishi Sinchai Yojana', nameTE: 'PM కృషి సించాయి యోజన',
    ministry: 'Ministry of Jal Shakti', ministryTE: 'జల్ శక్తి మంత్రిత్వ శాఖ',
    benefit: '55% subsidy for drip/sprinkler irrigation. Up to 90% for SC/ST farmers', benefitTE: 'డ్రిప్/స్ప్రింక్లర్ ఇరిగేషన్ కు 55% సబ్సిడీ. SC/ST రైతులకు 90%',
    eligibility: 'All farmers. SC/ST and small farmers get higher subsidy', eligibilityTE: 'అందరు రైతులు. SC/ST మరియు చిన్న రైతులకు ఎక్కువ సబ్సిడీ',
    documents: ['Land records', 'Caste certificate (if applicable)', 'Bank account', 'Photo'], documentsTE: ['భూమి రికార్డులు', 'కుల ధృవపత్రం (వర్తించినట్లయితే)', 'బ్యాంక్ ఖాతా'],
    howToApply: 'Apply through state agriculture department or PMKSY portal', howToApplyTE: 'రాష్ట్ర వ్యవసాయ శాఖ లేదా PMKSY పోర్టల్ ద్వారా దరఖాస్తు చేయండి',
    url: 'https://pmksy.gov.in', color: '#e0f2fe', badge: 'Irrigation', badgeTE: 'నీటిపారుదల'
  },
  {
    id: 4, icon: '🌱', name: 'Soil Health Card Scheme', nameTE: 'నేల ఆరోగ్య కార్డు పథకం',
    ministry: 'Ministry of Agriculture', ministryTE: 'వ్యవసాయ మంత్రిత్వ శాఖ',
    benefit: 'Free soil testing + personalized fertilizer recommendation card', benefitTE: 'ఉచిత నేల పరీక్ష + వ్యక్తిగతీకరించిన ఎరువు సిఫారసు కార్డు',
    eligibility: 'All farmers across India', eligibilityTE: 'భారతదేశంలోని అందరు రైతులు',
    documents: ['Aadhaar Card', 'Land details'], documentsTE: ['ఆధార్ కార్డు', 'భూమి వివరాలు'],
    howToApply: 'Visit nearest Soil Testing Lab or soilhealth.dac.gov.in', howToApplyTE: 'సమీప నేల పరీక్షా ప్రయోగశాలను సందర్శించండి లేదా soilhealth.dac.gov.in',
    url: 'https://soilhealth.dac.gov.in', color: '#fef9c3', badge: 'Free Service', badgeTE: 'ఉచిత సేవ'
  },
  {
    id: 5, icon: '🏦', name: 'Kisan Credit Card (KCC)', nameTE: 'కిసాన్ క్రెడిట్ కార్డు',
    ministry: 'Ministry of Finance / NABARD', ministryTE: 'ఆర్థిక మంత్రిత్వ శాఖ / NABARD',
    benefit: 'Crop loan up to ₹3 lakh at 4% interest rate (with prompt repayment)', benefitTE: '₹3 లక్షల వరకు పంట రుణం 4% వడ్డీతో',
    eligibility: 'All farmers, sharecroppers, oral lessees, tenant farmers', eligibilityTE: 'అందరు రైతులు, కౌలు రైతులు, పంటభాగస్వాములు',
    documents: ['Aadhaar', 'PAN', 'Land records', 'Passport photo', 'Bank passbook'], documentsTE: ['ఆధార్', 'PAN', 'భూమి రికార్డులు', 'ఫోటో', 'బ్యాంక్ పాస్‌బుక్'],
    howToApply: 'Apply at any bank (SBI, Cooperative Bank, RRB, Commercial Banks)', howToApplyTE: 'ఏ బ్యాంక్ లోనైనా దరఖాస్తు చేయండి (SBI, సహకార బ్యాంకు)',
    url: 'https://www.nabard.org/content1.aspx?id=594', color: '#fce7f3', badge: 'Credit', badgeTE: 'రుణం'
  },
  {
    id: 6, icon: '🏛️', name: 'YSR Rythu Bharosa (AP)', nameTE: 'YSR రైతు భరోసా (AP)',
    ministry: 'AP State Government', ministryTE: 'ఆంధ్రప్రదేశ్ రాష్ట్ర ప్రభుత్వం',
    benefit: '₹13,500/year to AP farmers (₹6,500 state + ₹2,000 PM-KISAN × 3)', benefitTE: 'AP రైతులకు ₹13,500/సంవత్సరం',
    eligibility: 'AP resident farmers with valid land records (Patta)', eligibilityTE: 'చెల్లుబాటు పట్టా కలిగిన AP నివాసి రైతులు',
    documents: ['Aadhaar', 'AP Patta (land records)', 'Bank account linked to Aadhaar'], documentsTE: ['ఆధార్', 'AP పట్టా', 'ఆధార్ లింక్ చేసిన బ్యాంక్ ఖాతా'],
    howToApply: 'Auto-enrolled via AP government. Check rythu.ap.gov.in', howToApplyTE: 'AP ప్రభుత్వం స్వయంచాలకంగా నమోదు చేస్తుంది. rythu.ap.gov.in చూడండి',
    url: 'https://rythu.ap.gov.in', color: '#ede9fe', badge: 'AP State', badgeTE: 'AP రాష్ట్రం'
  },
  {
    id: 7, icon: '🌿', name: 'National Horticulture Mission', nameTE: 'జాతీయ ఉద్యానవన మిషన్',
    ministry: 'Ministry of Agriculture', ministryTE: 'వ్యవసాయ మంత్రిత్వ శాఖ',
    benefit: '25-50% subsidy on fruits/vegetable cultivation, cold storage, processing units', benefitTE: 'పండ్లు/కూరగాయల సాగుకు 25-50% సబ్సిడీ',
    eligibility: 'Farmers growing horticulture crops — fruits, vegetables, spices', eligibilityTE: 'పండ్లు, కూరగాయలు, మసాలాలు పండించే రైతులు',
    documents: ['Land records', 'Bank account', 'Project proposal', 'Aadhaar'], documentsTE: ['భూమి రికార్డులు', 'బ్యాంక్ ఖాతా', 'ప్రాజెక్ట్ ప్రతిపాదన'],
    howToApply: 'Apply through state horticulture department or district collector office', howToApplyTE: 'రాష్ట్ర ఉద్యానవన శాఖ లేదా జిల్లా కలెక్టర్ కార్యాలయంలో దరఖాస్తు చేయండి',
    url: 'https://nhm.nic.in', color: '#d8f3dc', badge: 'Horticulture', badgeTE: 'ఉద్యానవనం'
  },
];

export default function SchemesPage({ language }) {
  const isTe = language === 'te';
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = schemes.filter(s => {
    const q = search.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.nameTE.includes(search) || s.badge.toLowerCase().includes(q);
  });

  return (
    <div style={st.root}>
      <div style={st.inner}>
        <div style={st.header}>
          <h2 style={st.title}>{isTe ? '🏛️ ప్రభుత్వ పథకాలు' : '🏛️ Government Schemes'}</h2>
          <p style={st.sub}>{isTe ? 'రైతులకు అందుబాటులో ఉన్న కేంద్ర & రాష్ట్ర పథకాలు' : 'Central & State schemes available for farmers'}</p>
        </div>

        {/* Search */}
        <div style={st.searchWrap}>
          <span style={st.searchIcon}>🔍</span>
          <input style={st.searchInput} placeholder={isTe ? 'పథకం పేరు వెతకండి...' : 'Search scheme name...'}
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {/* Helpline */}
        <div style={st.helpline}>
          📞 {isTe ? 'కిసాన్ కాల్ సెంటర్: ' : 'Kisan Call Centre: '}<strong>1800-180-1551</strong>
          {'  '}|{'  '}
          📱 {isTe ? 'PM-KISAN హెల్ప్‌లైన్: ' : 'PM-KISAN Helpline: '}<strong>155261</strong>
        </div>

        {/* Scheme cards */}
        <div style={st.grid}>
          {filtered.map(scheme => (
            <div key={scheme.id} style={{ ...st.card, borderTop: `4px solid ${scheme.color === '#d1fae5' ? '#16a34a' : scheme.color === '#dbeafe' ? '#3b82f6' : '#6b7280'}` }}>
              <div style={st.cardHeader}>
                <span style={st.cardIcon}>{scheme.icon}</span>
                <div style={st.cardTitleWrap}>
                  <h3 style={st.cardName}>{isTe ? scheme.nameTE : scheme.name}</h3>
                  <span style={{ ...st.badge, background: scheme.color }}>{isTe ? scheme.badgeTE : scheme.badge}</span>
                </div>
              </div>
              <p style={st.ministry}>{isTe ? scheme.ministryTE : scheme.ministry}</p>

              <div style={st.benefitBox}>
                <span style={st.benefitLabel}>{isTe ? '💰 లాభం:' : '💰 Benefit:'}</span>
                <span style={st.benefitText}>{isTe ? scheme.benefitTE : scheme.benefit}</span>
              </div>

              <div style={st.section}>
                <span style={st.sectionLabel}>✅ {isTe ? 'అర్హత:' : 'Eligibility:'}</span>
                <p style={st.sectionText}>{isTe ? scheme.eligibilityTE : scheme.eligibility}</p>
              </div>

              <div style={st.section}>
                <span style={st.sectionLabel}>📄 {isTe ? 'అవసరమైన పత్రాలు:' : 'Required Documents:'}</span>
                <div style={st.docList}>
                  {(isTe ? scheme.documentsTE : scheme.documents).map((d, i) => (
                    <span key={i} style={st.docChip}>{d}</span>
                  ))}
                </div>
              </div>

              <div style={st.section}>
                <span style={st.sectionLabel}>📝 {isTe ? 'దరఖాస్తు ఎలా చేయాలి:' : 'How to Apply:'}</span>
                <p style={st.sectionText}>{isTe ? scheme.howToApplyTE : scheme.howToApply}</p>
              </div>

              <a href={scheme.url} target="_blank" rel="noreferrer" style={st.applyBtn}>
                🌐 {isTe ? 'అధికారిక వెబ్‌సైట్ తెరవండి' : 'Visit Official Website'}
              </a>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={st.noResult}>
            <p>{isTe ? 'పథకం దొరకలేదు. మరో కీవర్డ్ ప్రయత్నించండి.' : 'No scheme found. Try another keyword.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const st = {
  root: { flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner: { maxWidth:900, margin:'0 auto', display:'flex', flexDirection:'column', gap:18 },
  header: { textAlign:'center' },
  title: { fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub: { color:'#6b7280', fontSize:14 },
  searchWrap: { display:'flex', alignItems:'center', gap:10, background:'#fff', borderRadius:12, border:'1.5px solid #d1d5db', padding:'10px 16px' },
  searchIcon: { fontSize:18 },
  searchInput: { flex:1, border:'none', outline:'none', fontSize:15, fontFamily:'inherit', background:'transparent' },
  helpline: { background:'linear-gradient(135deg,#1b4332,#2d6a4f)', color:'#95d5b2', padding:'12px 20px', borderRadius:12, fontSize:13, textAlign:'center' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(360px,1fr))', gap:18 },
  card: { background:'#fff', borderRadius:16, padding:'20px', border:'1px solid #e5e7eb', boxShadow:'0 2px 12px rgba(27,67,50,0.06)', display:'flex', flexDirection:'column', gap:12 },
  cardHeader: { display:'flex', alignItems:'flex-start', gap:12 },
  cardIcon: { fontSize:32 },
  cardTitleWrap: { flex:1 },
  cardName: { fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:700, color:'#1b4332', marginBottom:5 },
  badge: { display:'inline-block', padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700, color:'#374151' },
  ministry: { fontSize:12, color:'#6b7280', marginTop:-8 },
  benefitBox: { background:'#f0fdf4', borderRadius:10, padding:'10px 14px', border:'1px solid #d1fae5' },
  benefitLabel: { fontSize:12, fontWeight:700, color:'#1b4332', marginRight:6 },
  benefitText: { fontSize:13, color:'#166534', fontWeight:600 },
  section: { display:'flex', flexDirection:'column', gap:5 },
  sectionLabel: { fontSize:12, fontWeight:700, color:'#374151' },
  sectionText: { fontSize:13, color:'#6b7280', lineHeight:1.6, margin:0 },
  docList: { display:'flex', flexWrap:'wrap', gap:6 },
  docChip: { background:'#f3f4f6', color:'#374151', padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:500 },
  applyBtn: { display:'block', textAlign:'center', padding:'11px', borderRadius:12, background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', textDecoration:'none', fontSize:13, fontWeight:700, marginTop:4 },
  noResult: { textAlign:'center', color:'#6b7280', padding:40 },
};
