import React, { useState, useEffect } from 'react';
import { calculatorService } from '../services/api';

const cropList = [
  { name: 'Rice (Paddy)', nameTE: 'వరి' }, { name: 'Cotton', nameTE: 'పత్తి' },
  { name: 'Groundnut', nameTE: 'వేరుశనగ' }, { name: 'Tomato', nameTE: 'టమాటా' },
  { name: 'Chilli', nameTE: 'మిర్చి' }, { name: 'Maize (Corn)', nameTE: 'మొక్కజొన్న' },
  { name: 'Soybean', nameTE: 'సోయా బీన్' }, { name: 'Sunflower', nameTE: 'పొద్దుతిరుగుడు' },
  { name: 'Onion', nameTE: 'ఉల్లిపాయ' }, { name: 'Turmeric', nameTE: 'పసుపు' },
  { name: 'Banana', nameTE: 'అరటి' }, { name: 'Sugarcane', nameTE: 'చెరకు' },
  { name: 'Okra (Bhindi)', nameTE: 'బెండకాయ' }, { name: 'Sorghum (Jowar)', nameTE: 'జొన్న' },
  { name: 'Mango', nameTE: 'మామిడి' },
];

export default function CalculatorPage({ language }) {
  const isTe = language === 'te';
  const [form, setForm] = useState({ cropName: 'Rice (Paddy)', landSize: '', landUnit: 'acres', irrigationType: 'canal', soilQuality: 'medium' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const calculate = async () => {
    if (!form.landSize || isNaN(form.landSize) || parseFloat(form.landSize) <= 0) {
      setError(isTe ? 'సరైన భూమి పరిమాణం నమోదు చేయండి' : 'Please enter a valid land size'); return;
    }
    setLoading(true); setError(''); setResult(null);
    try {
      const r = await calculatorService.calculate(form);
      setResult(r.data);
    } catch (e) {
      // fallback local calc
      setResult(localCalculate(form));
    }
    setLoading(false);
  };

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '📊 దిగుబడి & ఆదాయ కాలిక్యులేటర్' : '📊 Yield & Income Calculator'}</h2>
          <p style={s.sub}>{isTe ? 'మీ పంట ఆదాయం అంచనా వేయండి' : 'Estimate your crop income before sowing'}</p>
        </div>

        {/* Form */}
        <div style={s.formCard}>
          <div style={s.formGrid}>

            {/* Crop */}
            <div style={s.field}>
              <label style={s.label}>{isTe ? '🌾 పంట' : '🌾 Crop'}</label>
              <select style={s.select} value={form.cropName} onChange={e => update('cropName', e.target.value)}>
                {cropList.map(c => (
                  <option key={c.name} value={c.name}>{isTe ? `${c.nameTE} (${c.name})` : c.name}</option>
                ))}
              </select>
            </div>

            {/* Land size */}
            <div style={s.field}>
              <label style={s.label}>{isTe ? '📐 భూమి పరిమాణం' : '📐 Land Size'}</label>
              <div style={s.inputRow}>
                <input style={s.input} type="number" min="0.1" step="0.1" placeholder={isTe ? 'పరిమాణం' : 'Size'}
                  value={form.landSize} onChange={e => update('landSize', e.target.value)} />
                <select style={{ ...s.select, width: 110, flex: 'none' }} value={form.landUnit} onChange={e => update('landUnit', e.target.value)}>
                  <option value="acres">{isTe ? 'ఎకరాలు' : 'Acres'}</option>
                  <option value="hectares">{isTe ? 'హెక్టార్లు' : 'Hectares'}</option>
                  <option value="guntas">{isTe ? 'గుంటలు' : 'Guntas'}</option>
                  <option value="cents">{isTe ? 'సెంట్లు' : 'Cents'}</option>
                </select>
              </div>
            </div>

            {/* Irrigation */}
            <div style={s.field}>
              <label style={s.label}>{isTe ? '💧 నీటిపారుదల రకం' : '💧 Irrigation Type'}</label>
              <select style={s.select} value={form.irrigationType} onChange={e => update('irrigationType', e.target.value)}>
                <option value="rainfed">{isTe ? 'వర్షాధారం' : 'Rainfed'}</option>
                <option value="canal">{isTe ? 'కాల్వ నీరు' : 'Canal'}</option>
                <option value="borewell">{isTe ? 'బోర్‌వెల్' : 'Borewell'}</option>
                <option value="drip">{isTe ? 'డ్రిప్' : 'Drip'}</option>
              </select>
            </div>

            {/* Soil quality */}
            <div style={s.field}>
              <label style={s.label}>{isTe ? '🌱 నేల నాణ్యత' : '🌱 Soil Quality'}</label>
              <select style={s.select} value={form.soilQuality} onChange={e => update('soilQuality', e.target.value)}>
                <option value="poor">{isTe ? 'తక్కువ' : 'Poor'}</option>
                <option value="medium">{isTe ? 'మధ్యమం' : 'Medium'}</option>
                <option value="good">{isTe ? 'మంచిది' : 'Good'}</option>
                <option value="excellent">{isTe ? 'అద్భుతం' : 'Excellent'}</option>
              </select>
            </div>

          </div>

          {error && <div style={s.error}>{error}</div>}

          <button style={s.calcBtn} onClick={calculate} disabled={loading}>
            {loading ? '⏳ ' + (isTe ? 'లెక్కిస్తోంది...' : 'Calculating...') : '🧮 ' + (isTe ? 'లెక్కించండి' : 'Calculate')}
          </button>
        </div>

        {/* Result */}
        {result && <ResultCard result={result} language={language} />}
      </div>
    </div>
  );
}

function ResultCard({ result, language }) {
  const isTe = language === 'te';
  const profitPositive = result.profit?.isProfit;

  return (
    <div style={s.resultWrap}>

      {/* Header */}
      <div style={s.resultHeader}>
        <div>
          <div style={s.resultCropName}>{isTe && result.crop.nameTE ? result.crop.nameTE : result.crop.name}</div>
          <div style={s.resultMeta}>{result.input.landSize} acres • {result.crop.season} • {result.crop.duration}</div>
        </div>
        <div style={{ ...s.profitBadge, background: profitPositive ? '#d8f3dc' : '#fee2e2', color: profitPositive ? '#1b4332' : '#991b1b' }}>
          {profitPositive ? '📈 ' : '📉 '}{isTe ? (profitPositive ? 'లాభం' : 'నష్టం') : (profitPositive ? 'Profitable' : 'Loss')}
        </div>
      </div>

      {/* Big 3 numbers */}
      <div style={s.bigGrid}>
        {[
          { label: isTe ? 'దిగుబడి' : 'Expected Yield', value: result.yield.average, sub: result.yield.total, icon: '🌾', color: '#d8f3dc' },
          { label: isTe ? 'ఆదాయం' : 'Revenue', value: result.revenue.average, sub: `${result.revenue.minimum} – ${result.revenue.maximum}`, icon: '💰', color: '#fef9c3' },
          { label: isTe ? 'లాభం' : 'Est. Profit', value: result.profit.minimum, sub: `upto ${result.profit.maximum}`, icon: profitPositive ? '📈' : '📉', color: profitPositive ? '#d1fae5' : '#fee2e2' },
        ].map((b, i) => (
          <div key={i} style={{ ...s.bigBox, background: b.color }}>
            <div style={s.bigIcon}>{b.icon}</div>
            <div style={s.bigLabel}>{b.label}</div>
            <div style={s.bigValue}>{b.value}</div>
            <div style={s.bigSub}>{b.sub}</div>
          </div>
        ))}
      </div>

      {/* Cost breakdown */}
      <div style={s.section}>
        <h4 style={s.sectionTitle}>{isTe ? '💸 ఖర్చుల వివరాలు' : '💸 Cost Breakdown'}</h4>
        <div style={s.costGrid}>
          {result.cost.breakdown?.map((b, i) => (
            <div key={i} style={s.costRow}>
              <span style={s.costItem}>{b.item}</span>
              <span style={s.costAmt}>{b.amount}</span>
            </div>
          ))}
          <div style={{ ...s.costRow, borderTop: '2px solid #e5e7eb', marginTop: 8, paddingTop: 8 }}>
            <span style={{ ...s.costItem, fontWeight: 700 }}>{isTe ? 'మొత్తం ఖర్చు' : 'Total Cost'}</span>
            <span style={{ ...s.costAmt, fontWeight: 700, color: '#dc2626' }}>{result.cost.total}</span>
          </div>
        </div>
      </div>

      {/* Tips */}
      {result.tips?.length > 0 && (
        <div style={s.section}>
          <h4 style={s.sectionTitle}>{isTe ? '💡 లాభం పెంచుకోవడానికి చిట్కాలు' : '💡 Tips to Maximize Profit'}</h4>
          {result.tips.map((t, i) => (
            <div key={i} style={s.tip}>{t}</div>
          ))}
        </div>
      )}
    </div>
  );
}

// Local fallback calculator (no backend needed)
function localCalculate(form) {
  const yieldMap = {
    'Rice (Paddy)': [25, 35, 18000, 2000, 2200],
    'Cotton': [8, 15, 22000, 6500, 7000],
    'Groundnut': [8, 12, 16000, 5550, 5550],
    'Tomato': [200, 300, 35000, 500, 2000],
    'Chilli': [15, 25, 28000, 8000, 15000],
    'Maize (Corn)': [25, 35, 14000, 1870, 1870],
    'Soybean': [8, 12, 12000, 4600, 4600],
    'Sunflower': [6, 10, 13000, 6760, 6760],
    'Onion': [80, 120, 30000, 800, 2500],
    'Turmeric': [25, 40, 40000, 7000, 14000],
    'Banana': [250, 350, 45000, 1500, 4000],
    'Sugarcane': [350, 450, 35000, 350, 400],
    'Okra (Bhindi)': [40, 60, 20000, 1000, 3000],
    'Sorghum (Jowar)': [10, 18, 10000, 3180, 3180],
    'Mango': [80, 150, 25000, 2000, 8000],
  };
  const d = yieldMap[form.cropName] || [15, 25, 15000, 2000, 2000];
  let acres = parseFloat(form.landSize);
  if (form.landUnit === 'hectares') acres *= 2.471;
  if (form.landUnit === 'guntas') acres /= 40;
  if (form.landUnit === 'cents') acres /= 100;
  const sm = { poor: 0.65, medium: 0.85, good: 1.0, excellent: 1.15 }[form.soilQuality] || 0.85;
  const im = { rainfed: 0.70, canal: 1.0, drip: 1.15, borewell: 0.90 }[form.irrigationType] || 1.0;
  const minY = (d[0] * sm * im * acres).toFixed(1);
  const maxY = (d[1] * sm * im * acres).toFixed(1);
  const avgY = (((d[0] + d[1]) / 2) * sm * im * acres).toFixed(1);
  const totalCost = (d[2] * acres).toFixed(0);
  const minR = (minY * d[3]).toFixed(0);
  const maxR = (maxY * d[4]).toFixed(0);
  const avgR = (avgY * ((d[3] + d[4]) / 2)).toFixed(0);
  const crop = cropList.find(c => c.name === form.cropName) || cropList[0];
  return {
    crop: { name: crop.name, nameTE: crop.nameTE, season: '—', duration: '—' },
    input: { landSize: acres.toFixed(2), landUnit: 'acres', irrigationType: form.irrigationType, soilQuality: form.soilQuality },
    yield: { average: `${avgY} quintals`, total: `${minY}–${maxY} quintals` },
    revenue: { average: `₹${Number(avgR).toLocaleString('en-IN')}`, minimum: `₹${Number(minR).toLocaleString('en-IN')}`, maximum: `₹${Number(maxR).toLocaleString('en-IN')}` },
    cost: {
      total: `₹${Number(totalCost).toLocaleString('en-IN')}`,
      breakdown: [
        { item: 'Seeds', amount: `₹${Math.round(d[2]*acres*0.15).toLocaleString('en-IN')}` },
        { item: 'Fertilizers', amount: `₹${Math.round(d[2]*acres*0.25).toLocaleString('en-IN')}` },
        { item: 'Pesticides', amount: `₹${Math.round(d[2]*acres*0.15).toLocaleString('en-IN')}` },
        { item: 'Labour', amount: `₹${Math.round(d[2]*acres*0.30).toLocaleString('en-IN')}` },
        { item: 'Irrigation', amount: `₹${Math.round(d[2]*acres*0.10).toLocaleString('en-IN')}` },
        { item: 'Miscellaneous', amount: `₹${Math.round(d[2]*acres*0.05).toLocaleString('en-IN')}` },
      ]
    },
    profit: { minimum: `₹${(minR - totalCost).toLocaleString('en-IN')}`, maximum: `₹${(maxR - totalCost).toLocaleString('en-IN')}`, isProfit: (minR - totalCost) > 0 },
    tips: ['💡 Use drip irrigation to boost yield by 15%', '🏪 Sell at APMC market for best prices', '📋 Keep cost records for government subsidy claims']
  };
}

const s = {
  root: { flex: 1, overflowY: 'auto', padding: 20 },
  inner: { maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 },
  header: { textAlign: 'center' },
  title: { fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: '#1b4332', marginBottom: 6 },
  sub: { color: '#6b7280', fontSize: 14 },
  formCard: { background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 12px rgba(27,67,50,0.06)' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16, marginBottom: 20 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: '#374151' },
  inputRow: { display: 'flex', gap: 8 },
  input: { flex: 1, padding: '11px 14px', borderRadius: 10, border: '1.5px solid #d1d5db', fontSize: 15, outline: 'none', fontFamily: 'inherit' },
  select: { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #d1d5db', fontSize: 14, outline: 'none', background: '#fff', fontFamily: 'inherit' },
  error: { background: '#fef2f2', color: '#dc2626', padding: '10px 14px', borderRadius: 10, fontSize: 13, marginBottom: 12 },
  calcBtn: { width: '100%', padding: '14px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg,#2d6a4f,#40916c)', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' },
  resultWrap: { background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #e5e7eb', boxShadow: '0 2px 16px rgba(27,67,50,0.08)' },
  resultHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  resultCropName: { fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: '#1b4332' },
  resultMeta: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  profitBadge: { padding: '6px 14px', borderRadius: 20, fontWeight: 700, fontSize: 13 },
  bigGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, marginBottom: 24 },
  bigBox: { borderRadius: 14, padding: '18px 16px', textAlign: 'center' },
  bigIcon: { fontSize: 28, marginBottom: 6 },
  bigLabel: { fontSize: 12, color: '#6b7280', fontWeight: 600, marginBottom: 6 },
  bigValue: { fontSize: 18, fontWeight: 700, color: '#1b4332', marginBottom: 4 },
  bigSub: { fontSize: 11, color: '#6b7280' },
  section: { marginTop: 20 },
  sectionTitle: { fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, color: '#1b4332', marginBottom: 12 },
  costGrid: { background: '#f8fdf9', borderRadius: 12, padding: '14px 16px' },
  costRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #e5e7eb', fontSize: 13 },
  costItem: { color: '#374151' },
  costAmt: { color: '#1b4332', fontWeight: 600 },
  tip: { background: '#f0fdf4', border: '1px solid #d1fae5', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#166534', marginBottom: 8, lineHeight: 1.5 },
};
