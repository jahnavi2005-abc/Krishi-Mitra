import React, { useState } from 'react';

export default function SuggestionsPanel({ prompts, onSelect }) {
  const [visible, setVisible] = useState(true);
  if (!visible || !prompts?.length) return null;

  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <span style={styles.headerText}>💡 Quick Questions</span>
        <button style={styles.closeBtn} onClick={() => setVisible(false)}>✕</button>
      </div>
      <div style={styles.scroll}>
        {prompts.map((p, i) => (
          <button key={i} style={styles.chip} onClick={() => { setVisible(false); onSelect(p); }}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrap: { background: '#f0fdf4', borderTop: '1px solid #d1fae5', padding: '10px 16px 12px', flexShrink: 0 },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  headerText: { fontSize: 12, fontWeight: 600, color: '#2d6a4f' },
  closeBtn: { background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: 14, lineHeight: 1 },
  scroll: { display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 },
  chip: { flexShrink: 0, padding: '7px 14px', borderRadius: 20, border: '1.5px solid #86efac', background: '#fff', color: '#166534', fontSize: 13, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'DM Sans', 'Tiro Telugu', sans-serif" },
};
