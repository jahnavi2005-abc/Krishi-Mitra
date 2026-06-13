import React, { useState, useEffect } from 'react';
import { getStoredTheme, applyTheme } from '../services/theme';

export default function DarkModeToggle({ size = 'normal' }) {
  const [theme, setTheme] = useState(getStoredTheme);

  useEffect(() => { applyTheme(theme); }, [theme]);

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const isDark = theme === 'dark';

  if (size === 'small') {
    return (
      <button onClick={toggle} title={isDark ? 'Switch to Light' : 'Switch to Dark'}
        style={{ background:'none', border:'none', fontSize:18, cursor:'pointer', padding:'4px 8px', borderRadius:8, lineHeight:1 }}>
        {isDark ? '☀️' : '🌙'}
      </button>
    );
  }

  return (
    <button onClick={toggle} style={s.toggle} title={isDark ? 'Light Mode' : 'Dark Mode'}>
      <div style={{ ...s.track, background: isDark ? '#2d6a4f' : '#d1d5db' }}>
        <div style={{ ...s.thumb, transform: isDark ? 'translateX(22px)' : 'translateX(0)' }}>
          <span style={{ fontSize: 12 }}>{isDark ? '🌙' : '☀️'}</span>
        </div>
      </div>
      <span style={s.label}>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}

const s = {
  toggle: { display:'flex', alignItems:'center', gap:8, background:'none', border:'none', cursor:'pointer', padding:'6px 8px', borderRadius:10 },
  track: { width:46, height:24, borderRadius:12, position:'relative', transition:'background .3s', flexShrink:0 },
  thumb: { position:'absolute', top:2, left:2, width:20, height:20, borderRadius:'50%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', transition:'transform .3s', boxShadow:'0 1px 4px rgba(0,0,0,.2)' },
  label: { fontSize:12, fontWeight:600, color:'var(--text-muted, #6b7280)' },
};
