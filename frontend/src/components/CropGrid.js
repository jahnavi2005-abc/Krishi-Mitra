import React, { useState } from 'react';

const fallbackCrops = [
  { name: 'Rice (Paddy)', nameTE: 'వరి', season: 'kharif', waterRequirement: 'high', duration: '100-150 days', avgYield: '25-35 q/acre', marketPrice: '₹2000-2200/q' },
  { name: 'Cotton', nameTE: 'పత్తి', season: 'kharif', waterRequirement: 'medium', duration: '160-200 days', avgYield: '8-15 q/acre', marketPrice: '₹6500-7000/q' },
  { name: 'Groundnut', nameTE: 'వేరుశనగ', season: 'kharif', waterRequirement: 'medium', duration: '100-120 days', avgYield: '8-12 q/acre', marketPrice: '₹5550/q' },
  { name: 'Tomato', nameTE: 'టమాటా', season: 'rabi', waterRequirement: 'medium', duration: '90-120 days', avgYield: '200-300 q/acre', marketPrice: '₹500-2000/q' },
  { name: 'Chilli', nameTE: 'మిర్చి', season: 'kharif', waterRequirement: 'medium', duration: '150-180 days', avgYield: '15-25 q/acre', marketPrice: '₹8000-15000/q' },
  { name: 'Maize', nameTE: 'మొక్కజొన్న', season: 'kharif', waterRequirement: 'medium', duration: '80-95 days', avgYield: '25-35 q/acre', marketPrice: '₹1870/q' },
];

const waterColors = { low: '#bbf7d0', medium: '#fef9c3', high: '#bfdbfe' };
const waterLabels_en = { low: 'Low Water', medium: 'Medium Water', high: 'High Water' };
const waterLabels_te = { low: 'తక్కువ నీరు', medium: 'మధ్యమ నీరు', high: 'ఎక్కువ నీరు' };
const seasonColors = { kharif: '#d8f3dc', rabi: '#dbeafe', zaid: '#fef9c3', perennial: '#ede9fe' };

export default function CropGrid({ crops, language, onAsk }) {
  const [filter, setFilter] = useState('all');
  const isTe = language === 'te';
  const list = (crops?.length ? crops : fallbackCrops).filter(c => filter === 'all' || c.season === filter);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>{isTe ? '🌾 పంట గైడ్' : '🌾 Crop Guide'}</h2>
        <div style={styles.filters}>
          {['all', 'kharif', 'rabi', 'zaid'].map(f => (
            <button key={f} style={{ ...styles.filterBtn, ...(filter === f ? styles.filterBtnActive : {}) }}
              onClick={() => setFilter(f)}>
              {f === 'all' ? (isTe ? 'అన్నీ' : 'All') : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {list.map((crop, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.cardTop}>
              <div>
                <div style={styles.cropName}>{isTe && crop.nameTE ? crop.nameTE : crop.name}</div>
                {isTe && crop.nameTE && <div style={styles.cropNameSub}>{crop.name}</div>}
              </div>
              <span style={{ ...styles.seasonBadge, background: seasonColors[crop.season] || '#f3f4f6' }}>
                {crop.season}
              </span>
            </div>

            <div style={styles.statsRow}>
              <span style={{ ...styles.stat, background: waterColors[crop.waterRequirement] || '#f3f4f6' }}>
                💧 {isTe ? waterLabels_te[crop.waterRequirement] : waterLabels_en[crop.waterRequirement]}
              </span>
              <span style={styles.stat}>⏱️ {crop.duration}</span>
            </div>

            <div style={styles.priceRow}>
              <div style={styles.priceItem}>
                <span style={styles.priceLabel}>{isTe ? 'దిగుబడి' : 'Yield'}</span>
                <span style={styles.priceVal}>{crop.avgYield}</span>
              </div>
              <div style={styles.priceItem}>
                <span style={styles.priceLabel}>{isTe ? 'ధర' : 'Price'}</span>
                <span style={styles.priceVal}>{crop.marketPrice}</span>
              </div>
            </div>

            <button style={styles.askBtn}
              onClick={() => onAsk(isTe ? `${crop.nameTE || crop.name} గురించి చెప్పండి` : `Tell me about ${crop.name} farming`)}>
              {isTe ? '💬 మరిన్ని వివరాలు' : '💬 Ask AI about this'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { flex: 1, overflowY: 'auto', padding: '20px' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 },
  title: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: '#1b4332' },
  filters: { display: 'flex', gap: 6 },
  filterBtn: { padding: '7px 16px', borderRadius: 20, border: '1.5px solid #d1d5db', background: '#fff', color: '#6b7280', fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  filterBtnActive: { background: '#2d6a4f', borderColor: '#2d6a4f', color: '#fff' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 },
  card: { background: '#fff', borderRadius: 16, padding: '18px 18px 14px', border: '1px solid #e5e7eb', boxShadow: '0 2px 12px rgba(27,67,50,0.06)', display: 'flex', flexDirection: 'column', gap: 12 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  cropName: { fontFamily: "'Space Grotesk', 'Tiro Telugu', sans-serif", fontWeight: 700, fontSize: 16, color: '#1b4332' },
  cropNameSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  seasonBadge: { padding: '4px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600, color: '#374151', textTransform: 'capitalize' },
  statsRow: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  stat: { padding: '5px 10px', borderRadius: 8, fontSize: 12, fontWeight: 500, color: '#374151', background: '#f3f4f6' },
  priceRow: { display: 'flex', gap: 12 },
  priceItem: { flex: 1, background: '#f8fdf9', borderRadius: 10, padding: '8px 12px' },
  priceLabel: { display: 'block', fontSize: 11, color: '#6b7280', marginBottom: 3 },
  priceVal: { fontSize: 13, fontWeight: 600, color: '#1b4332' },
  askBtn: { padding: '10px', borderRadius: 10, border: '1.5px solid #86efac', background: '#f0fdf4', color: '#166534', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 2 },
};
