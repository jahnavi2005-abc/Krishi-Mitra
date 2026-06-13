import React from 'react';

const categoryColors = {
  crop: '#d8f3dc',
  pest: '#fee2e2',
  fertilizer: '#fef9c3',
  weather: '#dbeafe',
  irrigation: '#e0f2fe',
  general: '#f3f4f6',
};

const categoryIcons = {
  crop: '🌾',
  pest: '🐛',
  fertilizer: '💊',
  weather: '🌤️',
  irrigation: '💧',
  general: '🤖',
};

// Simple markdown-like renderer for **bold** and bullet points
function renderContent(text) {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (!line.trim()) return <br key={i} />;
    
    // Render **bold**
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((p, j) =>
      p.startsWith('**') && p.endsWith('**')
        ? <strong key={j} style={{ color: '#1b4332' }}>{p.slice(2, -2)}</strong>
        : p
    );
    
    if (line.trim().startsWith('•')) {
      return <div key={i} style={styles.bullet}>• {rendered.map((r, j) => <span key={j}>{typeof r === 'string' ? r.replace(/^•\s*/, '') : r}</span>)}</div>;
    }
    
    return <div key={i} style={styles.line}>{rendered}</div>;
  });
}

export default function MessageBubble({ message, language }) {
  const isUser = message.role === 'user';
  const catColor = categoryColors[message.category] || categoryColors.general;
  const catIcon = categoryIcons[message.category] || '🤖';

  return (
    <div style={{ ...styles.row, justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
      {!isUser && (
        <div style={{ ...styles.avatar, background: catColor, border: `1.5px solid ${catColor}` }}>
          {catIcon}
        </div>
      )}
      
      <div style={{
        ...styles.bubble,
        ...(isUser ? styles.userBubble : styles.assistantBubble),
        ...(message.offline ? styles.offlineBubble : {}),
      }}>
        {message.offline && (
          <div style={styles.offlineNote}>⚡ Offline mode</div>
        )}
        <div style={styles.content}>
          {renderContent(message.content)}
        </div>
        <div style={styles.time}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          {message.language === 'te' && <span style={styles.langTag}>తె</span>}
        </div>
      </div>

      {isUser && (
        <div style={{ ...styles.avatar, background: '#2d6a4f' }}>
          <span style={{ color: '#fff', fontSize: 14 }}>👨‍🌾</span>
        </div>
      )}
    </div>
  );
}

const styles = {
  row: { display: 'flex', alignItems: 'flex-end', gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 },
  bubble: { maxWidth: '72%', borderRadius: 18, padding: '12px 16px', lineHeight: 1.6, fontSize: 14.5, wordBreak: 'break-word' },
  userBubble: { background: 'linear-gradient(135deg, #2d6a4f, #40916c)', color: '#fff', borderBottomRightRadius: 4 },
  assistantBubble: { background: '#fff', color: '#1a1a2e', borderBottomLeftRadius: 4, boxShadow: '0 2px 12px rgba(27,67,50,0.08)', border: '1px solid #e5e7eb' },
  offlineBubble: { borderTop: '2px solid #f59e0b' },
  offlineNote: { fontSize: 11, color: '#b45309', marginBottom: 6, fontStyle: 'italic' },
  content: { fontFamily: "'DM Sans', sans-serif" },
  line: { marginBottom: 2 },
  bullet: { marginBottom: 4, paddingLeft: 4 },
  time: { fontSize: 11, opacity: 0.55, marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 },
  langTag: { background: 'rgba(0,0,0,0.08)', padding: '1px 6px', borderRadius: 4, fontSize: 10, fontFamily: "'Tiro Telugu', serif" },
};
