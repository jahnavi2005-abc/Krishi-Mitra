import React, { useState } from 'react';
import { authService } from '../services/api';

export default function AuthPage({ language, onAuth, onBack }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', language: language });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isTe = language === 'te';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = mode === 'register'
        ? await authService.register(form)
        : await authService.login({ email: form.email, phone: form.phone, password: form.password });
      onAuth(res.data.user, res.data.token);
    } catch (err) {
      setError(err.response?.data?.error || (isTe ? 'సర్వర్ కనెక్షన్ విఫలమైంది. ఫ్రంట్‌ఎండ్ మాత్రమే అమలవుతోంది.' : 'Server connection failed. Ensure backend is running.'));
    }
    setLoading(false);
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <button style={styles.back} onClick={onBack}>← {isTe ? 'వెనక్కి' : 'Back'}</button>
        
        <div style={styles.logoRow}>
          <span style={{ fontSize: 36 }}>🌱</span>
          <h1 style={styles.logoText}>Krishi Mitra</h1>
        </div>

        <div style={styles.tabs}>
          {['login', 'register'].map(m => (
            <button
              key={m}
              style={{ ...styles.tab, ...(mode === m ? styles.tabActive : {}) }}
              onClick={() => { setMode(m); setError(''); }}
            >
              {m === 'login' ? (isTe ? 'లాగిన్' : 'Login') : (isTe ? 'నమోదు' : 'Register')}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>{isTe ? 'పేరు *' : 'Full Name *'}</label>
              <input style={styles.input} type="text" required placeholder={isTe ? 'మీ పేరు' : 'Your name'}
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>{isTe ? 'ఇమెయిల్' : 'Email'}</label>
            <input style={styles.input} type="email" placeholder={isTe ? 'ఇమెయిల్ చిరునామా' : 'Email address'}
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>

          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>{isTe ? 'ఫోన్ నంబర్' : 'Phone Number'}</label>
              <input style={styles.input} type="tel" placeholder={isTe ? 'మొబైల్ నంబర్' : 'Mobile number'}
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>{isTe ? 'పాస్‌వర్డ్ *' : 'Password *'}</label>
            <input style={styles.input} type="password" required minLength={6} placeholder={isTe ? 'పాస్‌వర్డ్ (కనిష్టం 6)' : 'Password (min 6 chars)'}
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>

          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>{isTe ? 'భాష ప్రాధాన్యత' : 'Language Preference'}</label>
              <select style={styles.input} value={form.language} onChange={e => setForm({ ...form, language: e.target.value })}>
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>
          )}

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? '...' : (mode === 'login' ? (isTe ? '🔑 లాగిన్' : '🔑 Login') : (isTe ? '✅ నమోదు చేయండి' : '✅ Register'))}
          </button>
        </form>

        <div style={styles.divider}>
          <span>{isTe ? 'లేదా' : 'OR'}</span>
        </div>

        <button style={styles.guestBtn} onClick={onBack}>
          {isTe ? '🚜 గెస్ట్‌గా కొనసాగండి' : '🚜 Continue as Guest'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  root: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #d8f3dc 0%, #fefae0 100%)', padding: 20 },
  card: { background: '#fff', borderRadius: 20, padding: '36px 32px', width: '100%', maxWidth: 440, boxShadow: '0 8px 40px rgba(27,67,50,0.15)', position: 'relative' },
  back: { position: 'absolute', top: 16, left: 16, background: 'none', border: 'none', color: '#2d6a4f', fontSize: 14, cursor: 'pointer', fontWeight: 500 },
  logoRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 24, marginTop: 8 },
  logoText: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: '#1b4332' },
  tabs: { display: 'flex', background: '#f0fdf4', borderRadius: 12, padding: 4, marginBottom: 24, gap: 4 },
  tab: { flex: 1, padding: '10px', borderRadius: 10, border: 'none', background: 'transparent', color: '#6b7280', fontWeight: 600, fontSize: 14, cursor: 'pointer' },
  tabActive: { background: '#2d6a4f', color: '#fff' },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: '#374151' },
  input: { padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 15, outline: 'none', transition: 'border 0.2s' },
  error: { background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 14px', borderRadius: 10, fontSize: 13 },
  submitBtn: { padding: '14px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, #2d6a4f, #40916c)', color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 4 },
  divider: { textAlign: 'center', color: '#9ca3af', fontSize: 13, margin: '16px 0', position: 'relative' },
  guestBtn: { width: '100%', padding: '12px', borderRadius: 12, border: '1.5px solid #d1d5db', background: '#f9fafb', color: '#374151', fontSize: 14, fontWeight: 600, cursor: 'pointer' },
};
