import React, { useState, useEffect } from 'react';
import { weatherService } from '../services/api';

const seasonEmoji = { 'Kharif (Monsoon)': '🌧️', 'Rabi (Winter)': '❄️', 'Zaid (Summer)': '☀️' };

export default function WeatherCard({ language }) {
  const isTe = language === 'te';
  const [advisory, setAdvisory] = useState(null);
  const [current, setCurrent] = useState(null);
  const [city, setCity] = useState('Chittoor');
  const [inputCity, setInputCity] = useState('Chittoor');
  const [loadingCurrent, setLoadingCurrent] = useState(false);
  const [locError, setLocError] = useState('');

  useEffect(() => { weatherService.getAdvisory().then(r => setAdvisory(r.data)).catch(() => {}); }, []);

  useEffect(() => { fetchWeather('Chittoor'); }, []);

  const fetchWeather = async (c) => {
    setLoadingCurrent(true); setLocError('');
    try {
      const r = await weatherService.getCurrent(c);
      setCurrent(r.data);
    } catch (e) {
      setLocError(isTe ? 'వాతావరణ సమాచారం లభ్యం కాలేదు' : 'Could not fetch weather');
    }
    setLoadingCurrent(false);
  };

  const handleGPS = () => {
    if (!navigator.geolocation) return;
    setLoadingCurrent(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const r = await weatherService.getCurrent(null, pos.coords.latitude, pos.coords.longitude);
          setCurrent(r.data); setCity(r.data.city); setInputCity(r.data.city);
        } catch { setLocError('GPS weather failed'); }
        setLoadingCurrent(false);
      },
      () => { setLocError('Location access denied'); setLoadingCurrent(false); }
    );
  };

  return (
    <div style={s.container}>
      <div style={s.inner}>

        {/* ── Current Weather ────────────────────────────────────── */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h3 style={s.cardTitle}>{isTe ? '🌤️ ప్రస్తుత వాతావరణం' : '🌤️ Current Weather'}</h3>
            <div style={s.searchRow}>
              <input style={s.cityInput} value={inputCity}
                onChange={e => setInputCity(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && fetchWeather(inputCity)}
                placeholder={isTe ? 'నగరం పేరు...' : 'Enter city...'} />
              <button style={s.searchBtn} onClick={() => fetchWeather(inputCity)}>🔍</button>
              <button style={s.gpsBtn} onClick={handleGPS} title="Use my location">📍</button>
            </div>
          </div>

          {loadingCurrent ? (
            <div style={s.loading}><div style={s.spinner} /></div>
          ) : locError ? (
            <div style={s.error}>{locError}</div>
          ) : current ? (
            <>
              <div style={s.weatherMain}>
                <div style={s.weatherIcon}>{current.icon}</div>
                <div>
                  <div style={s.tempText}>{current.temp}°C</div>
                  <div style={s.cityName}>{current.city}</div>
                  <div style={s.weatherDesc}>{current.description}</div>
                </div>
                {current.mock && <div style={s.mockBadge}>Demo data</div>}
              </div>
              <div style={s.statsGrid}>
                {[
                  { icon: '🌡️', label: isTe ? 'అనుభవం' : 'Feels like', val: `${current.feels_like}°C` },
                  { icon: '💧', label: isTe ? 'తేమ' : 'Humidity', val: `${current.humidity}%` },
                  { icon: '💨', label: isTe ? 'గాలి' : 'Wind', val: `${current.wind_speed} km/h` },
                  { icon: '🌧️', label: isTe ? 'వర్షం' : 'Rain', val: current.rain_mm > 0 ? `${current.rain_mm}mm` : (isTe ? 'లేదు' : 'None') },
                ].map((st, i) => (
                  <div key={i} style={s.statBox}>
                    <div style={s.statIcon}>{st.icon}</div>
                    <div style={s.statVal}>{st.val}</div>
                    <div style={s.statLabel}>{st.label}</div>
                  </div>
                ))}
              </div>
              <div style={s.adviceBox}>
                <span style={s.adviceText}>{isTe ? current.farming_adviceTE : current.farming_advice}</span>
              </div>
              {current.mock && (
                <div style={s.apiNote}>
                  💡 {isTe
                    ? 'నిజమైన వాతావరణం కోసం backend .env లో OPENWEATHER_API_KEY జోడించండి (openweathermap.org — ఉచితం)'
                    : 'For live weather, add OPENWEATHER_API_KEY in backend .env (free at openweathermap.org)'}
                </div>
              )}
            </>
          ) : null}
        </div>

        {/* ── Seasonal Advisory ─────────────────────────────────── */}
        {advisory && (
          <div style={s.card}>
            <div style={s.seasonBanner}>
              <span style={s.seasonEmoji}>{seasonEmoji[advisory.season] || '🌱'}</span>
              <div>
                <div style={s.seasonName}>{isTe ? advisory.seasonTE || advisory.season : advisory.season}</div>
                <div style={s.seasonSub}>{advisory.month} • {advisory.rainfall}</div>
              </div>
            </div>

            <h4 style={s.subTitle}>{isTe ? '🌾 సీజన్ పంటలు' : '🌾 Season Crops'}</h4>
            <div style={s.chipRow}>
              {(isTe ? advisory.cropsTE : advisory.crops)?.map((c, i) => (
                <span key={i} style={s.chip}>{c}</span>
              ))}
            </div>

            <h4 style={s.subTitle}>{isTe ? '💡 వ్యవసాయ చిట్కాలు' : '💡 Farming Tips'}</h4>
            {(isTe ? advisory.tipsTE : advisory.tips)?.map((t, i) => (
              <div key={i} style={s.tip}><span style={s.tipNum}>{i + 1}</span><span>{t}</span></div>
            ))}
          </div>
        )}

        {/* ── Useful Links ──────────────────────────────────────── */}
        <div style={s.card}>
          <h4 style={s.subTitle}>{isTe ? '📱 ఉపయోగకరమైన సేవలు' : '📱 Useful Resources'}</h4>
          <div style={s.linkGrid}>
            {[
              { name: 'IMD Mausam', url: 'https://mausam.imd.gov.in', desc: isTe ? 'అధికారిక వాతావరణ అంచనా' : 'Official weather forecast' },
              { name: 'eNAM Portal', url: 'https://www.enam.gov.in', desc: isTe ? 'జాతీయ వ్యవసాయ మార్కెట్' : 'National agri market' },
              { name: 'PM-KISAN', url: 'https://pmkisan.gov.in', desc: isTe ? 'రైతు సహాయ పథకం' : 'Farmer support scheme' },
              { name: 'Kisan Call Centre', url: 'tel:1800-180-1551', desc: isTe ? 'ఉచిత రైతు హెల్ప్‌లైన్' : 'Free farmer helpline: 1551' },
            ].map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noreferrer" style={s.linkCard}>
                <div style={s.linkName}>{r.name}</div>
                <div style={s.linkDesc}>{r.desc}</div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const s = {
  container: { flex: 1, overflowY: 'auto', padding: 20 },
  inner: { maxWidth: 700, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 },
  card: { background: '#fff', borderRadius: 16, padding: '20px 22px', border: '1px solid #e5e7eb', boxShadow: '0 2px 12px rgba(27,67,50,0.06)' },
  cardHeader: { marginBottom: 16 },
  cardTitle: { fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: '#1b4332', marginBottom: 12 },
  searchRow: { display: 'flex', gap: 8 },
  cityInput: { flex: 1, padding: '9px 14px', borderRadius: 10, border: '1.5px solid #d1d5db', fontSize: 14, outline: 'none', fontFamily: 'inherit' },
  searchBtn: { padding: '9px 14px', borderRadius: 10, border: 'none', background: '#2d6a4f', color: '#fff', cursor: 'pointer', fontSize: 15 },
  gpsBtn: { padding: '9px 12px', borderRadius: 10, border: '1.5px solid #d1d5db', background: '#f9fafb', cursor: 'pointer', fontSize: 15 },
  loading: { display: 'flex', justifyContent: 'center', padding: 30 },
  spinner: { width: 32, height: 32, border: '3px solid #d1d5db', borderTopColor: '#2d6a4f', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
  error: { color: '#dc2626', fontSize: 14, padding: '12px', background: '#fef2f2', borderRadius: 10 },
  weatherMain: { display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20, position: 'relative' },
  weatherIcon: { fontSize: 56, lineHeight: 1 },
  tempText: { fontSize: 40, fontWeight: 700, color: '#1b4332', lineHeight: 1 },
  cityName: { fontSize: 16, fontWeight: 600, color: '#374151', marginTop: 4 },
  weatherDesc: { fontSize: 13, color: '#6b7280', textTransform: 'capitalize', marginTop: 2 },
  mockBadge: { position: 'absolute', top: 0, right: 0, background: '#fef9c3', color: '#92400e', fontSize: 11, padding: '3px 8px', borderRadius: 6, fontWeight: 600 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 16 },
  statBox: { background: '#f8fdf9', borderRadius: 12, padding: '12px 8px', textAlign: 'center', border: '1px solid #d1fae5' },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statVal: { fontSize: 15, fontWeight: 700, color: '#1b4332' },
  statLabel: { fontSize: 11, color: '#6b7280', marginTop: 2 },
  adviceBox: { background: 'linear-gradient(135deg,#d8f3dc,#b7e4c7)', borderRadius: 12, padding: '12px 16px' },
  adviceText: { fontSize: 13, color: '#1b4332', fontWeight: 500, lineHeight: 1.5 },
  apiNote: { marginTop: 12, fontSize: 12, color: '#92400e', background: '#fef9c3', padding: '10px 14px', borderRadius: 10, lineHeight: 1.5 },
  seasonBanner: { display: 'flex', alignItems: 'center', gap: 16, background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', borderRadius: 14, padding: '18px 20px', marginBottom: 18 },
  seasonEmoji: { fontSize: 44 },
  seasonName: { color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18 },
  seasonSub: { color: '#95d5b2', fontSize: 13, marginTop: 4 },
  subTitle: { fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: '#1b4332', margin: '16px 0 10px' },
  chipRow: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  chip: { background: '#d8f3dc', color: '#1b4332', padding: '5px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, fontFamily: "'Tiro Telugu',sans-serif" },
  tip: { display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.5, color: '#374151', lineHeight: 1.6, marginBottom: 8 },
  tipNum: { width: 22, height: 22, borderRadius: '50%', background: '#d8f3dc', color: '#1b4332', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 2 },
  linkGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 10 },
  linkCard: { display: 'block', textDecoration: 'none', background: '#f8fdf9', border: '1px solid #d1fae5', borderRadius: 10, padding: '12px 14px' },
  linkName: { color: '#2d6a4f', fontWeight: 600, fontSize: 14, marginBottom: 3 },
  linkDesc: { color: '#6b7280', fontSize: 12 },
};
