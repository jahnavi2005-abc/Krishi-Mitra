import React, { useState, useEffect } from 'react';

export default function PWAInstallPrompt({ language }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(false);
  const isTe = language === 'te';

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true); return;
    }
    const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); setShow(true); };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setInstalled(true);
    setDeferredPrompt(null); setShow(false);
  };

  if (installed || !show) return null;

  return (
    <div style={s.banner}>
      <span style={s.icon}>📱</span>
      <div style={s.text}>
        <strong>{isTe ? 'యాప్ ఇన్‌స్టాల్ చేయండి' : 'Install Krishi Mitra'}</strong>
        <span style={s.sub}>{isTe ? 'హోమ్ స్క్రీన్‌కు జోడించండి' : 'Add to home screen for offline use'}</span>
      </div>
      <button style={s.installBtn} onClick={install}>
        {isTe ? 'ఇన్‌స్టాల్' : 'Install'}
      </button>
      <button style={s.closeBtn} onClick={() => setShow(false)}>✕</button>
    </div>
  );
}

const s = {
  banner: {
    position: 'fixed', bottom: 80, left: 16, right: 16, zIndex: 500,
    background: 'linear-gradient(135deg, #1b4332, #2d6a4f)',
    borderRadius: 16, padding: '14px 16px',
    display: 'flex', alignItems: 'center', gap: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    animation: 'slideUpFade .4s ease',
  },
  icon: { fontSize: 28, flexShrink: 0 },
  text: { flex: 1, display: 'flex', flexDirection: 'column', gap: 2 },
  sub: { fontSize: 12, color: '#95d5b2', fontWeight: 400 },
  installBtn: {
    padding: '8px 16px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.4)',
    background: 'rgba(255,255,255,0.15)', color: '#fff',
    fontSize: 13, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
  },
  closeBtn: {
    background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)',
    fontSize: 16, cursor: 'pointer', padding: '4px', flexShrink: 0,
  },
};
