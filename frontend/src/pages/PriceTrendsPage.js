import React, { useState, useEffect, useRef } from 'react';

const priceHistory = {
  'Rice (Paddy)': {
    nameTE: 'వరి', icon: '🌾', unit: '₹/quintal', color: '#2d6a4f',
    data: [1850,1900,1950,2000,1980,2050,2100,2080,2000,2150,2200,2180],
    msp: 2183, forecast: 2250,
    insight: 'Rice prices typically peak post-harvest (Oct-Nov). MSP is ₹2183/quintal.',
    insightTE: 'వరి ధరలు కోత తర్వాత (అక్టో-నవం) గరిష్టంగా ఉంటాయి. MSP ₹2183/క్వింటల్.',
  },
  'Cotton': {
    nameTE: 'పత్తి', icon: '🌿', unit: '₹/quintal', color: '#7c3aed',
    data: [6200,6100,6300,6500,6800,7000,6900,6700,6500,6600,6800,7000],
    msp: 7020, forecast: 7200,
    insight: 'Cotton prices are strong this year driven by export demand. MSP ₹7020/quintal.',
    insightTE: 'ఎగుమతి డిమాండ్ వల్ల పత్తి ధరలు బలంగా ఉన్నాయి. MSP ₹7020/క్వింటల్.',
  },
  'Groundnut': {
    nameTE: 'వేరుశనగ', icon: '🥜', unit: '₹/quintal', color: '#d97706',
    data: [5200,5300,5100,5400,5600,5500,5700,5800,5550,5600,5700,5800],
    msp: 5850, forecast: 5900,
    insight: 'Groundnut prices are stable near MSP. Good time to hold stock.',
    insightTE: 'వేరుశనగ ధరలు MSP దగ్గర స్థిరంగా ఉన్నాయి. స్టాక్ ఉంచడం మంచిది.',
  },
  'Chilli': {
    nameTE: 'మిర్చి', icon: '🌶️', unit: '₹/quintal', color: '#dc2626',
    data: [8000,7500,9000,12000,15000,13000,10000,8500,9000,11000,14000,12000],
    msp: null, forecast: 13000,
    insight: 'Chilli prices are highly volatile. April-May typically see peak prices.',
    insightTE: 'మిర్చి ధరలు చాలా అస్థిరంగా ఉంటాయి. ఏప్రిల్-మే లో సాధారణంగా గరిష్ట ధరలు.',
  },
  'Tomato': {
    nameTE: 'టమాటా', icon: '🍅', unit: '₹/quintal', color: '#ea580c',
    data: [500,800,1200,2000,1500,800,600,500,700,1500,2000,1800],
    msp: null, forecast: 1600,
    insight: 'Tomato prices are seasonal and volatile. Dec-Jan and Jun-Jul see price spikes.',
    insightTE: 'టమాటా ధరలు సీజనల్ మరియు అస్థిరంగా ఉంటాయి. డిసె-జన మరియు జూన్-జూలై లో ధర పెరుగుతుంది.',
  },
  'Maize (Corn)': {
    nameTE: 'మొక్కజొన్న', icon: '🌽', unit: '₹/quintal', color: '#ca8a04',
    data: [1700,1750,1800,1870,1850,1900,1920,1880,1870,1950,2000,1980],
    msp: 1962, forecast: 2050,
    insight: 'Maize demand is rising due to ethanol policy. Prices expected to stay above MSP.',
    insightTE: 'ఇథనాల్ విధానం వల్ల మొక్కజొన్న డిమాండ్ పెరుగుతోంది. ధరలు MSP పైన ఉంటాయని అంచనా.',
  },
  'Onion': {
    nameTE: 'ఉల్లిపాయ', icon: '🧅', unit: '₹/quintal', color: '#9333ea',
    data: [800,600,700,1000,2000,2500,1800,1000,800,1200,2000,2500],
    msp: null, forecast: 2200,
    insight: 'Onion prices spike during monsoon due to supply disruption. Stock in summer.',
    insightTE: 'మాన్సూన్ సమయంలో సరఫరా తగ్గడం వల్ల ఉల్లి ధరలు పెరుగుతాయి.',
  },
  'Turmeric': {
    nameTE: 'పసుపు', icon: '💛', unit: '₹/quintal', color: '#eab308',
    data: [7000,7200,8000,10000,13000,14000,12000,10000,9000,10000,11000,12000],
    msp: null, forecast: 13000,
    insight: 'Turmeric prices surged due to low production and export demand.',
    insightTE: 'తక్కువ ఉత్పత్తి మరియు ఎగుమతి డిమాండ్ వల్ల పసుపు ధరలు పెరిగాయి.',
  },
};

const monthLabels    = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monthLabelsTE  = ['జన','ఫిబ్','మార్','ఏప్రి','మే','జూన్','జూలై','ఆగ','సెప్','అక్టో','నవ','డిసె'];

function MiniChart({ data, color, width = 280, height = 120 }) {
  const pad = { t:16, r:12, b:28, l:56 };
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;
  const min = Math.min(...data) * 0.97;
  const max = Math.max(...data) * 1.03;
  const scaleX = i => pad.l + (i / (data.length - 1)) * W;
  const scaleY = v => pad.t + H - ((v - min) / (max - min)) * H;

  const linePath = data.map((v,i) => `${i===0?'M':'L'}${scaleX(i)},${scaleY(v)}`).join(' ');
  const areaPath = `${linePath} L${scaleX(data.length-1)},${height-pad.b} L${scaleX(0)},${height-pad.b} Z`;

  return (
    <svg width={width} height={height} style={{ overflow:'visible' }}>
      <defs>
        <linearGradient id={`g${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      {/* Y grid lines */}
      {[0,0.25,0.5,0.75,1].map((t,i)=>{
        const y = pad.t + H * (1-t);
        const val = Math.round(min + (max-min)*t);
        return (
          <g key={i}>
            <line x1={pad.l} x2={pad.l+W} y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1"/>
            <text x={pad.l-6} y={y+4} textAnchor="end" fontSize="9" fill="#94a3b8">{(val/1000).toFixed(1)}k</text>
          </g>
        );
      })}
      {/* Area fill */}
      <path d={areaPath} fill={`url(#g${color.replace('#','')})`}/>
      {/* Line */}
      <path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {/* Data points */}
      {data.map((v,i)=>(
        <circle key={i} cx={scaleX(i)} cy={scaleY(v)} r="3" fill={color} stroke="#fff" strokeWidth="1.5"/>
      ))}
      {/* X labels */}
      {data.map((v,i)=> i%2===0 && (
        <text key={i} x={scaleX(i)} y={height-pad.b+14} textAnchor="middle" fontSize="9" fill="#94a3b8">
          {monthLabels[i]}
        </text>
      ))}
    </svg>
  );
}

function BigChart({ data, color, msp, language, width = 580, height = 200 }) {
  const isTe = language === 'te';
  const pad = { t:20, r:20, b:36, l:64 };
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;
  const min = Math.min(...data, msp||Infinity) * 0.95;
  const max = Math.max(...data, msp||0) * 1.05;
  const scaleX = i => pad.l + (i / (data.length - 1)) * W;
  const scaleY = v => pad.t + H - ((v - min) / (max - min)) * H;
  const linePath = data.map((v,i) => `${i===0?'M':'L'}${scaleX(i)},${scaleY(v)}`).join(' ');
  const areaPath = `${linePath} L${scaleX(data.length-1)},${height-pad.b} L${scaleX(0)},${height-pad.b} Z`;
  const [hovered, setHovered] = useState(null);

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ overflow:'visible' }}>
      <defs>
        <linearGradient id="bigGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      {[0,0.2,0.4,0.6,0.8,1].map((t,i)=>{
        const y = pad.t + H*(1-t);
        const val = Math.round(min+(max-min)*t);
        return (
          <g key={i}>
            <line x1={pad.l} x2={pad.l+W} y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1"/>
            <text x={pad.l-8} y={y+4} textAnchor="end" fontSize="10" fill="#94a3b8">₹{(val/1000).toFixed(1)}k</text>
          </g>
        );
      })}
      {/* MSP line */}
      {msp && (
        <g>
          <line x1={pad.l} x2={pad.l+W} y1={scaleY(msp)} y2={scaleY(msp)} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,3"/>
          <text x={pad.l+W+4} y={scaleY(msp)+4} fontSize="10" fill="#ef4444" fontWeight="700">MSP</text>
        </g>
      )}
      <path d={areaPath} fill="url(#bigGrad)"/>
      <path d={linePath} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      {data.map((v,i)=>(
        <g key={i}>
          <circle cx={scaleX(i)} cy={scaleY(v)} r={hovered===i?6:4} fill={hovered===i?color:'#fff'} stroke={color} strokeWidth="2"
            style={{cursor:'pointer'}} onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)}/>
          {hovered===i && (
            <g>
              <rect x={scaleX(i)-32} y={scaleY(v)-30} width={64} height={22} rx={6} fill={color}/>
              <text x={scaleX(i)} y={scaleY(v)-15} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">₹{v.toLocaleString('en-IN')}</text>
            </g>
          )}
        </g>
      ))}
      {(isTe ? monthLabelsTE : monthLabels).map((m,i)=>(
        <text key={i} x={scaleX(i)} y={height-pad.b+18} textAnchor="middle" fontSize="10" fill="#64748b">{m}</text>
      ))}
    </svg>
  );
}

export default function PriceTrendsPage({ language }) {
  const isTe = language === 'te';
  const [selected, setSelected] = useState('Rice (Paddy)');
  const crop = priceHistory[selected];
  const prices = crop.data;
  const currentPrice = prices[prices.length - 1];
  const prevPrice = prices[prices.length - 2];
  const change = currentPrice - prevPrice;
  const changePct = ((change / prevPrice) * 100).toFixed(1);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a,b)=>a+b,0) / prices.length);

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '📈 పంట ధర ట్రెండ్లు' : '📈 Crop Price Trends'}</h2>
          <p style={s.sub}>{isTe ? 'గత 12 నెలల ధర చరిత్ర మరియు అంచనాలు' : 'Last 12 months price history & forecasts'}</p>
        </div>

        {/* Crop selector */}
        <div style={s.selectorWrap}>
          {Object.entries(priceHistory).map(([key, val]) => (
            <button key={key} style={{ ...s.cropBtn, ...(selected===key ? { ...s.cropBtnOn, borderColor: val.color, color: val.color, background: val.color+'18' } : {}) }}
              onClick={() => setSelected(key)}>
              {val.icon} {isTe ? val.nameTE : key.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Main chart card */}
        <div style={s.mainCard}>
          <div style={s.mainCardHeader}>
            <div>
              <h3 style={s.mainCropName}>{crop.icon} {isTe ? crop.nameTE : selected}</h3>
              <p style={s.mainUnit}>{crop.unit}</p>
            </div>
            <div style={s.priceDisplay}>
              <div style={s.currentPrice}>₹{currentPrice.toLocaleString('en-IN')}</div>
              <div style={{ ...s.priceChange, color: change >= 0 ? '#16a34a' : '#dc2626' }}>
                {change >= 0 ? '▲' : '▼'} ₹{Math.abs(change)} ({changePct}%)
              </div>
            </div>
          </div>

          <div style={s.chartWrap}>
            <BigChart data={prices} color={crop.color} msp={crop.msp} language={language} />
          </div>

          {/* Stats row */}
          <div style={s.statsRow}>
            {[
              { label: isTe?'ন্যূনতম':'12M Low',   value: `₹${minPrice.toLocaleString('en-IN')}`,   color:'#dc2626' },
              { label: isTe?'গড়':'Average',          value: `₹${avgPrice.toLocaleString('en-IN')}`,   color:'#d97706' },
              { label: isTe?'সর্বোচ্চ':'12M High',  value: `₹${maxPrice.toLocaleString('en-IN')}`,   color:'#16a34a' },
              { label: isTe?'అంచనా':'Forecast',      value: `₹${crop.forecast.toLocaleString('en-IN')}`, color: crop.color },
              ...(crop.msp ? [{ label:'MSP', value:`₹${crop.msp.toLocaleString('en-IN')}`, color:'#ef4444' }] : []),
            ].map((st,i) => (
              <div key={i} style={s.statBox}>
                <div style={{ ...s.statVal, color: st.color }}>{st.value}</div>
                <div style={s.statLbl}>{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Insight box */}
        <div style={{ ...s.insightBox, borderLeft:`4px solid ${crop.color}` }}>
          <span style={s.insightIcon}>💡</span>
          <p style={s.insightText}>{isTe ? crop.insightTE : crop.insight}</p>
        </div>

        {/* All crops mini grid */}
        <h3 style={s.allTitle}>{isTe ? '📊 అన్ని పంటల అవలోకనం' : '📊 All Crops Overview'}</h3>
        <div style={s.miniGrid}>
          {Object.entries(priceHistory).map(([key, val]) => {
            const last = val.data[val.data.length-1];
            const prev = val.data[val.data.length-2];
            const chg = last - prev;
            return (
              <div key={key} style={{ ...s.miniCard, ...(selected===key ? s.miniCardOn : {}) }}
                onClick={() => setSelected(key)}>
                <div style={s.miniCardTop}>
                  <span style={s.miniIcon}>{val.icon}</span>
                  <div>
                    <div style={s.miniName}>{isTe ? val.nameTE : key.split(' ')[0]}</div>
                    <div style={{ ...s.miniChange, color: chg>=0?'#16a34a':'#dc2626' }}>{chg>=0?'▲':'▼'} {Math.abs(chg)}</div>
                  </div>
                  <div style={s.miniPrice}>₹{last.toLocaleString('en-IN')}</div>
                </div>
                <div style={{ marginTop:8 }}>
                  <MiniChart data={val.data} color={val.color} width={180} height={60}/>
                </div>
              </div>
            );
          })}
        </div>

        <div style={s.disclaimer}>
          ⚠️ {isTe ? 'ధరలు నమూనా సూచనలు. తాజా ధరల కోసం స్థానిక APMC మార్కెట్ లేదా eNAM.gov.in చూడండి.' : 'Prices are indicative. For live rates check your local APMC market or eNAM.gov.in'}
        </div>
      </div>
    </div>
  );
}

const s = {
  root:{ flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner:{ maxWidth:860, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 },
  header:{ textAlign:'center' },
  title:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub:{ color:'#6b7280', fontSize:14 },
  selectorWrap:{ display:'flex', flexWrap:'wrap', gap:8 },
  cropBtn:{ padding:'7px 14px', borderRadius:20, border:'1.5px solid #e5e7eb', background:'#fff', fontSize:13, fontWeight:500, cursor:'pointer', fontFamily:"'Tiro Telugu','DM Sans',sans-serif", transition:'all .2s' },
  cropBtnOn:{ fontWeight:700 },
  mainCard:{ background:'#fff', borderRadius:18, padding:'22px', border:'1px solid #e5e7eb', boxShadow:'0 2px 16px rgba(27,67,50,.07)' },
  mainCardHeader:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 },
  mainCropName:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:20, fontWeight:700, color:'#1b4332' },
  mainUnit:{ fontSize:12, color:'#6b7280', marginTop:4 },
  priceDisplay:{ textAlign:'right' },
  currentPrice:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:26, fontWeight:800, color:'#1b4332' },
  priceChange:{ fontSize:13, fontWeight:700, marginTop:4 },
  chartWrap:{ width:'100%', overflowX:'auto' },
  statsRow:{ display:'flex', flexWrap:'wrap', gap:10, marginTop:16, paddingTop:16, borderTop:'1px solid #f1f5f9' },
  statBox:{ flex:'1 1 80px', textAlign:'center', background:'#f8fdf9', borderRadius:10, padding:'10px 8px' },
  statVal:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:800 },
  statLbl:{ fontSize:11, color:'#6b7280', marginTop:3 },
  insightBox:{ background:'#fff', borderRadius:14, padding:'14px 18px', border:'1px solid #e5e7eb', display:'flex', alignItems:'flex-start', gap:10 },
  insightIcon:{ fontSize:20, flexShrink:0 },
  insightText:{ fontSize:14, color:'#374151', lineHeight:1.6, margin:0 },
  allTitle:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332' },
  miniGrid:{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12 },
  miniCard:{ background:'#fff', borderRadius:14, padding:'14px', border:'1.5px solid #e5e7eb', cursor:'pointer', transition:'all .2s' },
  miniCardOn:{ border:'1.5px solid #2d6a4f', boxShadow:'0 2px 12px rgba(45,106,79,.15)' },
  miniCardTop:{ display:'flex', alignItems:'center', gap:8 },
  miniIcon:{ fontSize:22 },
  miniName:{ fontFamily:"'Space Grotesk',sans-serif", fontSize:13, fontWeight:700, color:'#1b4332' },
  miniChange:{ fontSize:11, fontWeight:600 },
  miniPrice:{ marginLeft:'auto', fontFamily:"'Space Grotesk',sans-serif", fontSize:14, fontWeight:800, color:'#1b4332' },
  disclaimer:{ fontSize:12, color:'#92400e', background:'#fef9c3', padding:'10px 14px', borderRadius:10 },
};
