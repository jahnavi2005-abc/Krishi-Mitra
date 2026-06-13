import React, { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { chatService, cropService } from '../services/api';
import MessageBubble from '../components/MessageBubble';
import SuggestionsPanel from '../components/SuggestionsPanel';
import WeatherCard from '../components/WeatherCard';
import CropGrid from '../components/CropGrid';
import VoiceButton from '../components/VoiceButton';
import CalculatorPage from './CalculatorPage';
import DiseaseScannerPage from './DiseaseScannerPage';
import CropCalendarPage from './CropCalendarPage';
import SchemesPage from './SchemesPage';
import ExportPDF from '../components/ExportPDF';
import DarkModeToggle from '../components/DarkModeToggle';
import OnboardingTour from '../components/OnboardingTour';
import { useResetTour } from '../components/OnboardingTour';
import PriceTrendsPage from './PriceTrendsPage';
import CropRotationPage from './CropRotationPage';
import FarmerProfilePage from './FarmerProfilePage';

const TABS = ['chat', 'crops', 'weather', 'calculator', 'scanner', 'calendar', 'schemes', 'prices', 'rotation', 'profile'];

const quickPrompts = {
  en: ['Which crop for black soil?', 'Rice pest management', 'Cotton fertilizer schedule', 'Tomato diseases', 'Mango pest control', 'Turmeric cultivation'],
  te: ['నల్ల నేలకు ఏ పంట?', 'వరి పురుగుల నివారణ', 'పత్తి ఎరువుల వేళ', 'టమాటా వ్యాధులు', 'మామిడి పురుగులు', 'పసుపు సాగు']
};

async function localAIFallback(message) {
  const isTe = /[\u0C00-\u0C7F]/.test(message);
  const lower = message.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi') || message.includes('నమస్కారం')) {
    return { response: isTe ? `నమస్కారం! 🌱 నేను మీ వ్యవసాయ సహాయకుడిని.\n\n• 🌾 **పంట ఎంపిక**\n• 🐛 **పురుగుల నివారణ**\n• 💊 **ఎరువుల సలహా**\n• 🌤️ **వాతావరణ సూచనలు**\n\nమీ ప్రశ్న అడగండి!` : `Namaste! 🌱 I'm your AI Agricultural Assistant.\n\n• 🌾 Crop Selection\n• 🐛 Pest Management\n• 💊 Fertilizer Advice\n• 🌤️ Weather Guidance\n\nAsk me anything!`, language: isTe ? 'te' : 'en', category: 'general' };
  }
  if (lower.includes('rice') || lower.includes('paddy') || message.includes('వరి')) {
    return { response: isTe ? `**వరి:**\n\n📅 సీజన్: ఖరీఫ్\n⏱️ 100-150 రోజులు\n💧 నీటి అవసరం: ఎక్కువ\n📊 దిగుబడి: 25-35 క్వింటాళ్ళు/ఎకరా\n💰 MSP: ₹2000-2200/క్వింటల్` : `**Rice (Paddy):**\n\n📅 Season: Kharif\n⏱️ 100-150 days\n💧 Water: High\n📊 Yield: 25-35 q/acre\n💰 MSP: ₹2000-2200/quintal`, language: isTe ? 'te' : 'en', category: 'crop' };
  }
  return { response: isTe ? `బ్యాకెండ్ సర్వర్ అమలు చేయండి: cd backend && npm run dev\n\n⚡ "వరి", "పత్తి", "నమస్కారం" అని అడగవచ్చు.` : `Start backend server: cd backend && npm run dev\n\n⚡ Try: "rice", "cotton", "hello"`, language: isTe ? 'te' : 'en', category: 'general' };
}

export default function ChatPage({ user, language, setLanguage, onLogout }) {
  const [tab, setTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => localStorage.getItem('agri_session') || uuidv4());
  const [crops, setCrops] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showTour, setShowTour]       = useState(false);
  const resetTour = useResetTour();
  const [voiceActive, setVoiceActive] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const isTe = language === 'te';

  useEffect(() => {
    localStorage.setItem('agri_session', sessionId);
    setMessages([{
      id: 'welcome', role: 'assistant', timestamp: new Date(), category: 'general',
      content: isTe
        ? `నమస్కారం ${user?.name || 'రైతు'}! 🌱\n\nనేను మీ AI వ్యవసాయ సహాయకుడిని. తెలుగులో లేదా ఇంగ్లీష్ లో అడగండి:\n\n• **పంట ఎంపిక** - "నల్ల నేలకు ఏ పంట?"\n• **పురుగులు** - "వరి పురుగులకు ఏమి చేయాలి?"\n• **ఎరువులు** - "పత్తి ఎరువు వేళ"\n• **ధరలు** - "మొక్కజొన్న ధర"\n\n🎤 మైక్ బటన్ నొక్కి మాట్లాడవచ్చు!`
        : `Namaste ${user?.name || 'Farmer'}! 🌱\n\nI'm your AI Agricultural Assistant. Ask in Telugu or English:\n\n• **Crop selection** - "Which crop for black soil?"\n• **Pest control** - "What to do for rice pests?"\n• **Fertilizers** - "Cotton fertilizer schedule"\n• **Prices** - "Groundnut market price"\n\n🎤 Press the mic button to speak!`
    }]);
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { cropService.getAll().then(r => setCrops(r.data.crops || [])).catch(() => {}); }, []);

  const sendMessage = useCallback(async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput('');
    setLoading(true);
    setMessages(prev => [...prev, { id: uuidv4(), role: 'user', content: msg, timestamp: new Date() }]);

    // Inject farmer profile context
    const profile = (() => { try { return JSON.parse(localStorage.getItem('krishi_farmer_profile') || '{}'); } catch { return {}; } })();
    let enrichedMsg = msg;
    if (profile?.farmDetails?.soilType || profile?.location?.district) {
      const ctx = [];
      if (profile.location?.district)          ctx.push('District:' + profile.location.district);
      if (profile.farmDetails?.soilType)       ctx.push('Soil:' + profile.farmDetails.soilType);
      if (profile.farmDetails?.landSize)       ctx.push('Land:' + profile.farmDetails.landSize + ' ' + (profile.farmDetails.landUnit||'acres'));
      if (profile.farmDetails?.irrigationType) ctx.push('Irrigation:' + profile.farmDetails.irrigationType);
      if (profile.farmDetails?.primaryCrops?.length) ctx.push('Crops:' + profile.farmDetails.primaryCrops.slice(0,3).join(','));
      enrichedMsg = msg + ' [Farmer context: ' + ctx.join(', ') + ']';
    }

    try {
      const res = await chatService.sendMessage(enrichedMsg, sessionId, language);
      setMessages(prev => [...prev, { id: uuidv4(), role: 'assistant', content: res.data.response, timestamp: new Date(), category: res.data.category, language: res.data.language }]);
    } catch {
      const fallback = await localAIFallback(msg);
      setMessages(prev => [...prev, { id: uuidv4(), role: 'assistant', content: fallback.response, timestamp: new Date(), category: fallback.category, language: fallback.language, offline: true }]);
    }
    setLoading(false);
    inputRef.current?.focus();
  }, [input, sessionId, language]);

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };
  const clearChat = () => { setMessages([]); chatService.clearSession(sessionId).catch(() => {}); };

  const tabConfig = [
    { id: 'chat',       icon: '💬', labelEN: 'Chat',       labelTE: 'చాట్'         },
    { id: 'crops',      icon: '🌾', labelEN: 'Crops',      labelTE: 'పంటలు'        },
    { id: 'weather',    icon: '🌤️', labelEN: 'Weather',    labelTE: 'వాతావరణం'     },
    { id: 'calculator', icon: '📊', labelEN: 'Calculator', labelTE: 'కాలిక్యులేటర్' },
    { id: 'scanner',    icon: '📸', labelEN: 'Scanner',    labelTE: 'స్కానర్'         },
    { id: 'calendar',   icon: '📅', labelEN: 'Calendar',   labelTE: 'క్యాలెండర్'      },
    { id: 'schemes',    icon: '🏛️', labelEN: 'Schemes',    labelTE: 'పథకాలు'          },
    { id: 'prices',     icon: '📈', labelEN: 'Prices',     labelTE: 'ధరలు'             },
    { id: 'rotation',   icon: '🔄', labelEN: 'Rotation',   labelTE: 'పంట మార్పిడి'     },
    { id: 'profile',    icon: '👤', labelEN: 'Profile',    labelTE: 'ప్రొఫైల్'          },
  ];

  const topTitles = {
    chat: 'Krishi Mitra AI',
    crops: isTe ? 'పంట గైడ్' : 'Crop Guide',
    weather: isTe ? 'వాతావరణ సలహా' : 'Weather',
    calculator: isTe ? 'దిగుబడి కాలిక్యులేటర్' : 'Yield Calculator',
    scanner:    isTe ? 'వ్యాధి స్కానర్' : 'Disease Scanner',
    calendar:   isTe ? 'పంట క్యాలెండర్' : 'Crop Calendar',
    schemes:    isTe ? 'ప్రభుత్వ పథకాలు' : 'Govt Schemes',
    prices:     isTe ? 'ధర ట్రెండ్లు' : 'Price Trends',
    rotation:   isTe ? 'పంట మార్పిడి' : 'Crop Rotation',
    profile:    isTe ? 'రైతు ప్రొఫైల్' : 'Farmer Profile',
  };

  return (
    <div style={st.root}>
      {/* Sidebar */}
      <aside style={{ ...st.sidebar, ...(sidebarOpen ? {} : st.sidebarHidden) }}>
        <div style={st.sidebarHeader}>
          <span style={st.sidebarLogo}>🌱 Krishi Mitra</span>
          <button style={st.closeBtn} onClick={() => setSidebarOpen(false)}>✕</button>
        </div>

        <div style={st.userCard}>
          <div style={st.userAvatar}>{user?.name?.[0]?.toUpperCase() || '👨‍🌾'}</div>
          <div>
            <div style={st.userName}>{user?.name || (isTe ? 'గెస్ట్ రైతు' : 'Guest Farmer')}</div>
            <div style={st.userRole}>{isTe ? 'రైతు' : 'Farmer'}</div>
          </div>
        </div>

        <div style={st.langRow}>
          <span style={st.langLabel}>{isTe ? 'భాష:' : 'Language:'}</span>
          <div style={st.langBtns}>
            {['en', 'te'].map(l => (
              <button key={l} style={{ ...st.langBtn, ...(language === l ? st.langBtnOn : {}) }} onClick={() => setLanguage(l)}>
                {l === 'en' ? 'EN' : 'తె'}
              </button>
            ))}
          </div>
        </div>

        <nav style={st.nav}>
          {tabConfig.map(t => (
            <button key={t.id} style={{ ...st.navItem, ...(tab === t.id ? st.navItemOn : {}) }}
              onClick={() => { setTab(t.id); setSidebarOpen(false); }}>
              {t.icon} {isTe ? t.labelTE : t.labelEN}
            </button>
          ))}
        </nav>

        <div style={st.sidebarFooter}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'4px 6px' }}>
            <DarkModeToggle />
            <button style={{ background:'none', border:'none', color:'#95d5b2', fontSize:11, cursor:'pointer' }}
              onClick={() => { setShowTour(true); resetTour(); setSidebarOpen(false); }}>
              ❓ {isTe ? 'గైడ్' : 'Tour'}
            </button>
          </div>
          <button style={st.clearBtn} onClick={clearChat}>🗑️ {isTe ? 'చాట్ తుడిచేయి' : 'Clear Chat'}</button>
          <button style={st.logoutBtn} onClick={onLogout}>👋 {isTe ? 'నిష్క్రమించు' : 'Logout'}</button>
        </div>
      </aside>

      {sidebarOpen && <div style={st.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <main style={st.main}>
        {/* Top bar */}
        <div style={st.topBar}>
          <button style={st.menuBtn} onClick={() => setSidebarOpen(true)}>☰</button>
          <div style={st.topTitle}><span>🌱</span><span style={st.topTitleText}>{topTitles[tab]}</span></div>
          <div style={st.topRight}>
            <div style={st.statusDot} />
            {tab === 'chat' && <ExportPDF messages={messages} language={language} userName={user?.name} />}
            <div style={st.langMini}>
              {['en', 'te'].map(l => (
                <button key={l} style={{ ...st.langMiniBtn, ...(language === l ? st.langMiniBtnOn : {}) }} onClick={() => setLanguage(l)}>
                  {l === 'en' ? 'EN' : 'తె'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom nav tabs (mobile-friendly) */}
        <div style={st.bottomTabs}>
          {tabConfig.map(t => (
            <button key={t.id} style={{ ...st.bottomTab, ...(tab === t.id ? st.bottomTabOn : {}) }}
              onClick={() => setTab(t.id)}>
              <span>{t.icon}</span>
              <span style={st.bottomTabLabel}>{isTe ? t.labelTE : t.labelEN}</span>
            </button>
          ))}
        </div>

        {/* Tab: Chat */}
        {tab === 'chat' && (
          <div style={st.chatArea}>
            <div style={st.messages}>
              {messages.map(msg => <MessageBubble key={msg.id} message={msg} language={language} />)}
              {loading && (
                <div style={st.typingRow}>
                  <div style={st.typingBubble}>
                    {[0, 0.2, 0.4].map((d, i) => <span key={i} style={{ ...st.dot, animationDelay: `${d}s` }} />)}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <SuggestionsPanel prompts={quickPrompts[language]} onSelect={sendMessage} />

            <div style={st.inputArea}>
              <VoiceButton language={language} disabled={loading} onResult={(text) => { setInput(text); setTimeout(() => sendMessage(text), 100); }} />
              <textarea ref={inputRef} style={st.textarea} rows={1} value={input}
                onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
                placeholder={isTe ? 'మీ వ్యవసాయ ప్రశ్న ఇక్కడ టైప్ చేయండి...' : 'Type your farming question here...'}
                disabled={loading} />
              <button style={{ ...st.sendBtn, ...(!input.trim() || loading ? st.sendBtnOff : {}) }}
                onClick={() => sendMessage()} disabled={!input.trim() || loading}>➤</button>
            </div>
          </div>
        )}

        {tab === 'crops'      && <CropGrid crops={crops} language={language} onAsk={(q) => { setTab('chat'); sendMessage(q); }} />}
        {tab === 'weather'    && <WeatherCard language={language} />}
        {tab === 'calculator' && <CalculatorPage language={language} />}
        {tab === 'scanner'    && <DiseaseScannerPage language={language} />}
        {tab === 'calendar'   && <CropCalendarPage language={language} />}
        {tab === 'schemes'    && <SchemesPage language={language} />}
        {tab === 'prices'     && <PriceTrendsPage language={language} />}
        {tab === 'rotation'   && <CropRotationPage language={language} />}
        {tab === 'profile'    && <FarmerProfilePage language={language} user={user} />}
      </main>

      {showTour && <OnboardingTour language={language} onComplete={() => setShowTour(false)} />}

      <style>{`
        @keyframes bounce { 0%,80%,100%{transform:scale(0.4);opacity:0.4} 40%{transform:scale(1);opacity:1} }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

const st = {
  root: { display: 'flex', height: '100vh', background: '#f8fdf9', overflow: 'hidden', position: 'relative' },
  sidebar: { width: 260, background: 'linear-gradient(180deg,#1b4332,#2d6a4f)', display: 'flex', flexDirection: 'column', flexShrink: 0, zIndex: 100, transition: 'transform 0.3s' },
  sidebarHidden: { transform: 'translateX(-100%)', position: 'absolute', height: '100%' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 90 },
  sidebarHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px 16px' },
  sidebarLogo: { color: '#95d5b2', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 16 },
  closeBtn: { background: 'none', border: 'none', color: '#95d5b2', fontSize: 18, cursor: 'pointer' },
  userCard: { display: 'flex', alignItems: 'center', gap: 12, margin: '0 16px 20px', background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 14px' },
  userAvatar: { width: 38, height: 38, borderRadius: '50%', background: '#74c69d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#1b4332', flexShrink: 0 },
  userName: { color: '#fff', fontWeight: 600, fontSize: 14 },
  userRole: { color: '#95d5b2', fontSize: 12 },
  langRow: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px 16px' },
  langLabel: { color: '#95d5b2', fontSize: 13 },
  langBtns: { display: 'flex', gap: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 8, padding: 3 },
  langBtn: { padding: '4px 12px', borderRadius: 6, border: 'none', background: 'transparent', color: '#95d5b2', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  langBtnOn: { background: '#74c69d', color: '#1b4332' },
  nav: { flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 4 },
  navItem: { display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10, border: 'none', background: 'transparent', color: '#95d5b2', fontSize: 14, fontWeight: 500, cursor: 'pointer', textAlign: 'left' },
  navItemOn: { background: 'rgba(255,255,255,0.15)', color: '#fff' },
  sidebarFooter: { padding: '16px 12px 20px', display: 'flex', flexDirection: 'column', gap: 8 },
  clearBtn: { padding: '10px 14px', borderRadius: 10, border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fbbf24', fontSize: 13, cursor: 'pointer', textAlign: 'left' },
  logoutBtn: { padding: '10px 14px', borderRadius: 10, border: 'none', background: 'rgba(255,255,255,0.1)', color: '#f87171', fontSize: 13, cursor: 'pointer', textAlign: 'left' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 },
  topBar: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', background: '#fff', borderBottom: '1px solid #e5e7eb', flexShrink: 0 },
  menuBtn: { background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#374151' },
  topTitle: { display: 'flex', alignItems: 'center', gap: 8, flex: 1 },
  topTitleText: { fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, color: '#1b4332' },
  topRight: { display: 'flex', alignItems: 'center', gap: 12 },
  statusDot: { width: 8, height: 8, borderRadius: '50%', background: '#22c55e' },
  langMini: { display: 'flex', gap: 2, background: '#f3f4f6', borderRadius: 8, padding: 2 },
  langMiniBtn: { padding: '4px 10px', borderRadius: 6, border: 'none', background: 'transparent', color: '#6b7280', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  langMiniBtnOn: { background: '#2d6a4f', color: '#fff' },
  bottomTabs: { display: 'flex', background: '#fff', borderBottom: '1px solid #e5e7eb', flexShrink: 0 },
  bottomTab: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '10px 4px', border: 'none', background: 'transparent', color: '#9ca3af', fontSize: 18, cursor: 'pointer', borderBottom: '2px solid transparent', transition: 'all 0.2s' },
  bottomTabOn: { color: '#2d6a4f', borderBottom: '2px solid #2d6a4f', background: '#f0fdf4' },
  bottomTabLabel: { fontSize: 10, fontWeight: 600, fontFamily: "'Tiro Telugu','DM Sans',sans-serif" },
  chatArea: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  messages: { flex: 1, overflowY: 'auto', padding: '20px 20px 12px', display: 'flex', flexDirection: 'column', gap: 16 },
  typingRow: { display: 'flex', justifyContent: 'flex-start' },
  typingBubble: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, padding: '14px 18px', display: 'flex', gap: 5, alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: '50%', background: '#74c69d', display: 'inline-block', animation: 'bounce 1.2s infinite' },
  inputArea: { display: 'flex', gap: 8, padding: '12px 16px 16px', background: '#fff', borderTop: '1px solid #e5e7eb', flexShrink: 0, alignItems: 'flex-end' },
  textarea: { flex: 1, border: '1.5px solid #d1d5db', borderRadius: 14, padding: '12px 16px', fontSize: 15, resize: 'none', outline: 'none', fontFamily: "'DM Sans','Tiro Telugu',sans-serif", lineHeight: 1.5, maxHeight: 120, overflowY: 'auto', background: '#fafafa' },
  sendBtn: { width: 48, height: 48, borderRadius: 14, border: 'none', background: 'linear-gradient(135deg,#2d6a4f,#40916c)', color: '#fff', fontSize: 18, cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  sendBtnOff: { opacity: 0.45, cursor: 'not-allowed' },
};
