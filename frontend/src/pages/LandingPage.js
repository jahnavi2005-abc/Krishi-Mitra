import React, { useState, useEffect } from 'react';

const stats = [
  { num: '15+', label: 'Crops Covered',    labelTE: 'పంటలు',              icon: '🌾' },
  { num: '50+', label: 'Pest Solutions',   labelTE: 'పురుగు పరిష్కారాలు', icon: '🐛' },
  { num: '2',   label: 'Languages',        labelTE: 'భాషలు',              icon: '🗣️' },
  { num: '24/7',label: 'Available',        labelTE: 'అందుబాటు',           icon: '⚡' },
];

const features = [
  { icon: '🌾', en: 'Smart Crop Selection',    te: 'స్మార్ట్ పంట ఎంపిక',       desc_en: 'AI recommendations based on soil, season & region',   desc_te: 'నేల, సీజన్ ఆధారంగా AI సూచనలు',         color: '#bbf7d0', text: '#14532d' },
  { icon: '🐛', en: 'Pest & Disease Control',  te: 'పురుగు & వ్యాధి నివారణ',    desc_en: 'Identify and treat crop diseases with proven solutions', desc_te: 'వ్యాధులను గుర్తించి నివారించండి',         color: '#fecaca', text: '#7f1d1d' },
  { icon: '📸', en: 'Disease Image Scanner',   te: 'వ్యాధి చిత్ర స్కానర్',      desc_en: 'Upload leaf photo → instant disease diagnosis',        desc_te: 'ఆకు ఫోటో అప్‌లోడ్ → వ్యాధి నిర్ధారణ',   color: '#fef08a', text: '#713f12' },
  { icon: '💊', en: 'Fertilizer Schedules',    te: 'ఎరువుల వేళ',               desc_en: 'Stage-wise fertilizer plans for every crop',           desc_te: 'ప్రతి పంటకు దశల వారీ ఎరువుల ప్రణాళిక',   color: '#bae6fd', text: '#0c4a6e' },
  { icon: '📅', en: 'Crop Calendar',           te: 'పంట క్యాలెండర్',           desc_en: 'Month-by-month sowing & harvesting schedule',          desc_te: 'నెలవారీ విత్తన & కోత షెడ్యూల్',           color: '#ddd6fe', text: '#4c1d95' },
  { icon: '🏛️', en: 'Govt Schemes',           te: 'ప్రభుత్వ పథకాలు',          desc_en: 'PM-KISAN, PMFBY subsidies & eligibility guide',        desc_te: 'PM-KISAN, PMFBY సబ్సిడీలు',               color: '#fbcfe8', text: '#831843' },
  { icon: '🌤️', en: 'Live Weather',           te: 'తాజా వాతావరణం',            desc_en: 'Real-time weather with farming-specific advice',        desc_te: 'నిజ-సమయ వాతావరణ వ్యవసాయ సలహా',           color: '#a7f3d0', text: '#064e3b' },
  { icon: '📊', en: 'Yield Calculator',        te: 'దిగుబడి కాలిక్యులేటర్',    desc_en: 'Estimate income before you sow',                       desc_te: 'విత్తే ముందే ఆదాయం అంచనా వేయండి',         color: '#fde68a', text: '#78350f' },
  { icon: '📄', en: 'Export PDF Reports',      te: 'PDF నివేదికలు',             desc_en: 'Save farming advice as downloadable reports',          desc_te: 'వ్యవసాయ సలహాను PDF లో సేవ్ చేయండి',      color: '#bbf7d0', text: '#14532d' },
];

const testimonials = [
  { name: 'Raju Farmer',    nameTE: 'రాజు రైతు',    location: 'Guntur, AP',  text: 'This app helped me identify my chilli disease in seconds!',                           textTE: 'ఈ యాప్ నా మిర్చి వ్యాధిని వెంటనే గుర్తించింది!',                        crop: '🌶️' },
  { name: 'Lakshmi Devi',   nameTE: 'లక్ష్మి దేవి',  location: 'Nellore, AP', text: 'The Telugu support is amazing. I can now get advice in my own language.',           textTE: 'తెలుగు మద్దతు చాలా బాగుంది. నా భాషలో సలహా పొందగలుగుతున్నాను.',          crop: '🍅' },
  { name: 'Venkat Reddy',   nameTE: 'వెంకట్ రెడ్డి', location: 'Kurnool, AP', text: 'Yield calculator saved me from a bad crop choice this season.',                      textTE: 'దిగుబడి కాలిక్యులేటర్ నన్ను తప్పు పంట ఎంపిక నుండి కాపాడింది.',          crop: '🌾' },
];

const cropShowcase = ['వరి 🌾','పత్తి 🌿','వేరుశనగ 🥜','మిర్చి 🌶️','టమాటా 🍅','మొక్కజొన్న 🌽','పసుపు 💛','అరటి 🍌','మామిడి 🥭','చెరకు 🌿','ఉల్లిపాయ 🧅','జొన్న 🌱'];

export default function LandingPage({ language, setLanguage, onGuestLogin, onAuthPage }) {
  const isTe = language === 'te';
  const [scrolled, setScrolled]               = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [hoveredFeature, setHoveredFeature]   = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={s.page}>

      {/* ─── Navbar ─────────────────────────────────────────── */}
      <nav style={{ ...s.nav, ...(scrolled ? s.navSolid : {}) }}>
        <div style={s.navLogo}>
          <div style={s.navLogoIcon}>🌱</div>
          <span style={s.navLogoText}>Krishi Mitra</span>
          <span style={s.aiBadge}>AI</span>
        </div>
        <div style={s.navRight}>
          <div style={s.langPill}>
            {['en','te'].map(l => (
              <button key={l} onClick={() => setLanguage(l)}
                style={{ ...s.langBtn, ...(language===l ? s.langBtnOn : {}) }}>
                {l==='en' ? 'EN' : 'తె'}
              </button>
            ))}
          </div>
          <button style={s.loginBtn} onClick={onAuthPage}>{isTe ? 'లాగిన్' : 'Login'}</button>
          <button style={s.startBtn} onClick={onGuestLogin}>{isTe ? 'ప్రారంభించు →' : 'Get Started →'}</button>
        </div>
      </nav>

      {/* ─── Hero ───────────────────────────────────────────── */}
      <section style={s.hero}>
        {/* Decorative blobs */}
        <div style={s.blob1} /><div style={s.blob2} /><div style={s.blob3} />
        <div style={s.gridOverlay} />

        <div style={s.heroInner}>
          {/* Left */}
          <div style={s.heroLeft}>
            <div style={s.badgeRow}>
              <span style={s.badge1}>🤖 {isTe ? 'AI-ఆధారిత' : 'AI-Powered'}</span>
              <span style={s.badge2}>✨ {isTe ? 'వ్యాధి స్కానర్ కొత్తగా!' : 'Disease Scanner New!'}</span>
            </div>

            <h1 style={s.heroH1}>
              {isTe ? (
                <><span style={s.heroAccent}>కృషి మిత్ర</span> తో<br />స్మార్ట్ వ్యవసాయం</>
              ) : (
                <>Farm Smarter<br />with <span style={s.heroAccent}>Krishi Mitra AI</span></>
              )}
            </h1>

            <p style={s.heroP}>
              {isTe
                ? 'తెలుగులో లేదా ఇంగ్లీష్ లో మీ వ్యవసాయ ప్రశ్నలు అడగండి. పంట ఎంపిక నుండి మార్కెట్ ధరల వరకు — రైతుకు అవసరమైన అన్నీ ఒక్కచోట.'
                : 'Get instant farming advice in Telugu or English. From crop selection to market prices — everything a farmer needs in one place.'}
            </p>

            <div style={s.ctaRow}>
              <button style={s.primaryCta} onClick={onGuestLogin}>
                🚀 {isTe ? 'ఉచితంగా ప్రారంభించు' : 'Start Free — No Signup'}
              </button>
              <button style={s.secondaryCta} onClick={onAuthPage}>
                📝 {isTe ? 'ఖాతా తెరవండి' : 'Create Account'}
              </button>
            </div>

            <div style={s.trustRow}>
              {['✓ No login required','✓ Telugu & English','✓ 100% Free','✓ Works offline'].map((t,i) => (
                <span key={i} style={s.trustBadge}>{isTe && i===1 ? '✓ తెలుగు & English' : t}</span>
              ))}
            </div>
          </div>

          {/* Right — Chat preview card */}
          <div style={s.heroRight}>
            {/* Floating stat badges */}
            <div style={{ ...s.floatBadge, top:10, left:-20, background:'#d8f3dc' }}>
              <span style={s.floatBadgeIcon}>🌾</span>
              <span style={s.floatBadgeText}>15+ Crops</span>
            </div>
            <div style={{ ...s.floatBadge, bottom:60, right:-20, background:'#fef9c3' }}>
              <span style={s.floatBadgeIcon}>⭐</span>
              <span style={s.floatBadgeText}>Free Forever</span>
            </div>

            <div style={s.chatCard}>
              <div style={s.chatCardHeader}>
                <div style={s.chatDots}>
                  {['#ef4444','#fbbf24','#22c55e'].map((c,i)=><span key={i} style={{ ...s.chatDot, background:c }} />)}
                </div>
                <span style={s.chatCardTitle}>🌱 Krishi Mitra AI</span>
                <span style={s.liveDot}>● Live</span>
              </div>
              <div style={s.chatCardBody}>
                <div style={s.chatBotMsg}>
                  <span style={s.chatAvatar}>🤖</span>
                  <div style={s.chatBotBubble}>{isTe ? 'నమస్కారం! ఏ పంట వేయాలో చెప్పండి 🌾' : 'Namaste! Which crop to grow? 🌾'}</div>
                </div>
                <div style={s.chatUserRow}>
                  <div style={s.chatUserBubble}>{isTe ? 'నల్ల నేలకు ఏ పంట?' : 'Which crop for black soil?'}</div>
                </div>
                <div style={s.chatBotMsg}>
                  <span style={s.chatAvatar}>🤖</span>
                  <div style={s.chatBotBubble}>{isTe ? '✅ పత్తి, జొన్న, సోయా — నల్ల నేలకు అద్భుతం!' : '✅ Cotton, Sorghum, Soybean are perfect!'}</div>
                </div>
                <div style={s.chatBotMsg}>
                  <span style={s.chatAvatar}>🤖</span>
                  <div style={{ ...s.chatBotBubble, display:'flex', gap:5 }}>
                    {[0,0.2,0.4].map((d,i) => <span key={i} style={{ ...s.typingDot, animationDelay:`${d}s` }} />)}
                  </div>
                </div>
              </div>
              <div style={s.chatCardFooter}>
                <div style={s.chatInputFake}>
                  <span style={{ color:'#9ca3af', fontSize:13 }}>{isTe ? 'మీ ప్రశ్న టైప్ చేయండి...' : 'Type your question...'}</span>
                  <span style={s.chatMicIcon}>🎤</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats strip ────────────────────────────────────── */}
      <div style={s.statsStrip}>
        {stats.map((st,i) => (
          <React.Fragment key={i}>
            <div style={s.statItem}>
              <span style={s.statIcon}>{st.icon}</span>
              <span style={s.statNum}>{st.num}</span>
              <span style={s.statLabel}>{isTe ? st.labelTE : st.label}</span>
            </div>
            {i < stats.length-1 && <div style={s.statDivider} />}
          </React.Fragment>
        ))}
      </div>

      {/* ─── Crop ticker ────────────────────────────────────── */}
      <div style={s.tickerWrap}>
        <div style={s.tickerLabel}>{isTe ? '🌾 పంటలు:' : '🌾 Crops:'}</div>
        <div style={s.tickerTrack}>
          <div style={s.tickerInner}>
            {[...cropShowcase,...cropShowcase].map((c,i) => (
              <span key={i} style={s.tickerChip}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Features ───────────────────────────────────────── */}
      <section style={s.featSection}>
        <div style={s.sectionHead}>
          <div style={s.sectionPill}>✨ {isTe ? 'ఫీచర్లు' : 'Features'}</div>
          <h2 style={s.sectionH2}>{isTe ? 'మేము అందించేవి' : 'Everything You Need'}</h2>
          <p style={s.sectionSub}>{isTe ? 'ఒక్క యాప్ లో మీ సంపూర్ణ వ్యవసాయ సహాయకుడు' : 'One complete farming companion — from seed to sale'}</p>
        </div>
        <div style={s.featGrid}>
          {features.map((f,i) => (
            <div key={i} style={{ ...s.featCard, ...(hoveredFeature===i ? s.featCardHover : {}), background: hoveredFeature===i ? f.color : '#fff' }}
              onMouseEnter={() => setHoveredFeature(i)} onMouseLeave={() => setHoveredFeature(null)}>
              <div style={{ ...s.featIconWrap, background: f.color }}>
                <span style={s.featIcon}>{f.icon}</span>
              </div>
              <h3 style={{ ...s.featTitle, color: hoveredFeature===i ? f.text : '#1b4332' }}>{isTe ? f.te : f.en}</h3>
              <p style={s.featDesc}>{isTe ? f.desc_te : f.desc_en}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Testimonials ───────────────────────────────────── */}
      <section style={s.testiSection}>
        <div style={s.testiGlow} />
        <div style={s.sectionHead}>
          <div style={{ ...s.sectionPill, background:'rgba(255,255,255,0.15)', color:'#d8f3dc' }}>
            👨‍🌾 {isTe ? 'రైతుల అనుభవాలు' : 'Farmer Stories'}
          </div>
          <h2 style={{ ...s.sectionH2, color:'#fff' }}>{isTe ? 'రైతులు ఏమి చెబుతున్నారు?' : 'What Farmers Say'}</h2>
        </div>
        <div style={s.testiCard}>
          <div style={s.testiQuote}>"</div>
          <p style={s.testiText}>
            {isTe ? testimonials[activeTestimonial].textTE : testimonials[activeTestimonial].text}
          </p>
          <div style={s.testiFooter}>
            <span style={s.testiCrop}>{testimonials[activeTestimonial].crop}</span>
            <div>
              <div style={s.testiName}>{isTe ? testimonials[activeTestimonial].nameTE : testimonials[activeTestimonial].name}</div>
              <div style={s.testiLoc}>{testimonials[activeTestimonial].location}</div>
            </div>
          </div>
          <div style={s.testiDots}>
            {testimonials.map((_,i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)}
                style={{ ...s.testiDot, ...(i===activeTestimonial ? s.testiDotOn : {}) }} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ───────────────────────────────────── */}
      <section style={s.howSection}>
        <div style={s.sectionHead}>
          <div style={s.sectionPill}>📋 {isTe ? 'ఎలా వాడాలి' : 'How It Works'}</div>
          <h2 style={s.sectionH2}>{isTe ? '3 సులభ దశలు' : '3 Simple Steps'}</h2>
        </div>
        <div style={s.howGrid}>
          {[
            { step:'1', icon:'👆', en:'Open & Choose Language',  te:'తెరిచి భాష ఎంచుకోండి',    d_en:'No signup needed. Pick Telugu or English',          d_te:'నమోదు అక్కర్లేదు. తెలుగు లేదా ఇంగ్లీష్ ఎంచుకోండి' },
            { step:'2', icon:'💬', en:'Ask Your Question',       te:'మీ ప్రశ్న అడగండి',         d_en:'Type or speak your farming question',                d_te:'వ్యవసాయ ప్రశ్న టైప్ చేయండి లేదా మాట్లాడండి'        },
            { step:'3', icon:'✅', en:'Get Expert Advice',       te:'నిపుణుల సలహా పొందండి',     d_en:'Instant AI-powered personalised farming advice',     d_te:'వెంటనే AI వ్యక్తిగతీకరించిన సలహా పొందండి'          },
          ].map((h,i) => (
            <div key={i} style={s.howCard}>
              <div style={s.howStepNum}>{h.step}</div>
              <div style={s.howEmoji}>{h.icon}</div>
              <h3 style={s.howTitle}>{isTe ? h.te : h.en}</h3>
              <p style={s.howDesc}>{isTe ? h.d_te : h.d_en}</p>
              {i < 2 && <div style={s.howArrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ─── Final CTA ──────────────────────────────────────── */}
      <section style={s.finalCta}>
        <div style={s.finalCtaInner}>
          <div style={s.finalCtaLeft}>
            <h2 style={s.finalCtaH2}>{isTe ? 'ఈ రోజే మొదలుపెట్టండి' : 'Start Your Smart Farming Journey Today'}</h2>
            <p style={s.finalCtaP}>{isTe ? 'ఉచితం • లాగిన్ అక్కర్లేదు • తెలుగు మద్దతు' : 'Free forever • No login required • Telugu supported'}</p>
            <div style={s.finalCtaActions}>
              <button style={s.finalCtaBtn} onClick={onGuestLogin}>🌱 {isTe ? 'ఇప్పుడే ప్రారంభించు' : 'Start Chatting Free'}</button>
              <button style={s.finalCtaBtnSecondary} onClick={onAuthPage}>📝 {isTe ? 'ఖాతా తెరవండి' : 'Create Account'}</button>
            </div>
          </div>
          <div style={s.finalCtaRight}>
            {['🌾 Crop Selection','🐛 Pest Control','📸 Disease Scanner','📊 Yield Calculator','🏛️ Govt Schemes','📅 Crop Calendar'].map((f,i)=>(
              <div key={i} style={s.finalFeatureChip}>✓ {f}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────── */}
      <footer style={s.footer}>
        <div style={s.footerTop}>
          <div style={s.footerBrand}>
            <span style={{ fontSize:22 }}>🌱</span>
            <span style={s.footerBrandText}>Krishi Mitra</span>
            <span style={{ ...s.aiBadge, fontSize:9 }}>AI</span>
          </div>
          <div style={s.footerLinks}>
            {['PM-KISAN','eNAM Portal','IMD Weather','KVK Network'].map((l,i)=>(
              <span key={i} style={s.footerLink}>{l}</span>
            ))}
          </div>
        </div>
        <div style={s.footerBottom}>
          <p style={s.footerCopy}>© 2024 Krishi Mitra — {isTe ? 'రైతుల కోసం, AI చేత' : 'For Farmers, Powered by AI'}</p>
          <p style={s.footerCopy}>Built by Jahnavi Dasari · SVCET Chittoor · Kisan Helpline: 1800-180-1551</p>
        </div>
      </footer>

      <style>{`
        @keyframes ticker    { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes tdot      { 0%,80%,100%{transform:scale(.4);opacity:.4} 40%{transform:scale(1);opacity:1} }
        @keyframes floatUp   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes gradShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
      `}</style>
    </div>
  );
}

const s = {
  page: { minHeight:'100vh', background:'#ffffff', fontFamily:"'DM Sans',sans-serif", overflowX:'hidden' },

  /* Nav */
  nav: { position:'fixed', top:0, left:0, right:0, zIndex:200, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 48px', transition:'all .3s' },
  navSolid: { background:'rgba(255,255,255,0.97)', backdropFilter:'blur(16px)', boxShadow:'0 1px 0 #e5e7eb', padding:'13px 48px' },
  navLogo: { display:'flex', alignItems:'center', gap:9 },
  navLogoIcon: { fontSize:26, lineHeight:1 },
  navLogoText: { fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:20, color:'#1b4332', letterSpacing:'-.5px' },
  aiBadge: { background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', fontSize:10, fontWeight:800, padding:'2px 8px', borderRadius:6, letterSpacing:1 },
  navRight: { display:'flex', alignItems:'center', gap:12 },
  langPill: { display:'flex', background:'#f0fdf4', borderRadius:10, padding:3, gap:2, border:'1px solid #d1fae5' },
  langBtn: { padding:'5px 13px', borderRadius:8, border:'none', background:'transparent', fontSize:13, fontWeight:600, color:'#2d6a4f', cursor:'pointer', transition:'all .2s' },
  langBtnOn: { background:'#2d6a4f', color:'#fff' },
  loginBtn: { padding:'8px 18px', borderRadius:10, border:'1.5px solid #d1d5db', background:'transparent', color:'#374151', fontWeight:600, fontSize:14, cursor:'pointer' },
  startBtn: { padding:'9px 20px', borderRadius:10, border:'none', background:'linear-gradient(135deg,#1b4332,#2d6a4f)', color:'#fff', fontWeight:700, fontSize:14, cursor:'pointer', boxShadow:'0 4px 14px rgba(27,67,50,.3)' },

  /* Hero */
  hero: { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'110px 48px 70px', position:'relative', overflow:'hidden', background:'linear-gradient(160deg,#f0fdf4 0%,#ffffff 45%,#fefce8 100%)' },
  blob1: { position:'absolute', top:-160, right:-160, width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle,rgba(45,106,79,.10) 0%,transparent 70%)', pointerEvents:'none' },
  blob2: { position:'absolute', bottom:-120, left:-120, width:480, height:480, borderRadius:'50%', background:'radial-gradient(circle,rgba(244,162,97,.08) 0%,transparent 70%)', pointerEvents:'none' },
  blob3: { position:'absolute', top:'40%', left:'40%', width:320, height:320, borderRadius:'50%', background:'radial-gradient(circle,rgba(116,198,157,.07) 0%,transparent 70%)', pointerEvents:'none' },
  gridOverlay: { position:'absolute', inset:0, backgroundImage:'radial-gradient(circle,rgba(27,67,50,.04) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' },
  heroInner: { display:'flex', alignItems:'center', justifyContent:'space-between', gap:60, maxWidth:1200, width:'100%', zIndex:2, flexWrap:'wrap' },
  heroLeft: { flex:'1 1 440px', maxWidth:560 },
  badgeRow: { display:'flex', gap:10, flexWrap:'wrap', marginBottom:22 },
  badge1: { background:'linear-gradient(90deg,#d8f3dc,#b7e4c7)', color:'#1b4332', padding:'7px 16px', borderRadius:40, fontSize:13, fontWeight:700, border:'1px solid #95d5b2' },
  badge2: { background:'linear-gradient(90deg,#fef9c3,#fde68a)', color:'#92400e', padding:'7px 16px', borderRadius:40, fontSize:13, fontWeight:700, border:'1px solid #fcd34d' },
  heroH1: { fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(38px,5.5vw,66px)', fontWeight:800, color:'#0f172a', lineHeight:1.1, marginBottom:22, letterSpacing:'-1.5px' },
  heroAccent: { background:'linear-gradient(135deg,#1b4332,#40916c)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' },
  heroP: { fontSize:'clamp(15px,1.8vw,18px)', color:'#475569', lineHeight:1.75, marginBottom:36, maxWidth:480 },
  ctaRow: { display:'flex', gap:14, flexWrap:'wrap', marginBottom:24 },
  primaryCta: { padding:'15px 32px', borderRadius:14, border:'none', background:'linear-gradient(135deg,#1b4332,#2d6a4f)', color:'#fff', fontSize:16, fontWeight:700, cursor:'pointer', boxShadow:'0 8px 28px rgba(27,67,50,.35)', transition:'all .2s', letterSpacing:'.2px' },
  secondaryCta: { padding:'15px 26px', borderRadius:14, border:'2px solid #2d6a4f', background:'transparent', color:'#2d6a4f', fontSize:16, fontWeight:600, cursor:'pointer', transition:'all .2s' },
  trustRow: { display:'flex', gap:14, flexWrap:'wrap' },
  trustBadge: { fontSize:13, color:'#64748b', fontWeight:500 },

  /* Hero chat card */
  heroRight: { flex:'1 1 360px', display:'flex', justifyContent:'center', position:'relative' },
  floatBadge: { position:'absolute', zIndex:10, display:'flex', alignItems:'center', gap:6, borderRadius:12, padding:'8px 14px', boxShadow:'0 4px 16px rgba(0,0,0,.10)', animation:'floatUp 3s ease-in-out infinite' },
  floatBadgeIcon: { fontSize:18 },
  floatBadgeText: { fontSize:12, fontWeight:700, color:'#1b4332' },
  chatCard: { background:'#fff', borderRadius:24, boxShadow:'0 24px 60px rgba(27,67,50,.14), 0 4px 16px rgba(0,0,0,.06)', width:330, overflow:'hidden', border:'1px solid #e5e7eb' },
  chatCardHeader: { background:'linear-gradient(135deg,#1b4332 0%,#2d6a4f 100%)', padding:'16px 18px', display:'flex', alignItems:'center', gap:8 },
  chatDots: { display:'flex', gap:5 },
  chatDot: { width:11, height:11, borderRadius:'50%' },
  chatCardTitle: { flex:1, color:'#fff', fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:14, marginLeft:4 },
  liveDot: { color:'#86efac', fontSize:11, fontWeight:700 },
  chatCardBody: { padding:'18px 16px', display:'flex', flexDirection:'column', gap:13, minHeight:210 },
  chatAvatar: { fontSize:22, flexShrink:0 },
  chatBotMsg: { display:'flex', alignItems:'flex-start', gap:8 },
  chatBotBubble: { background:'#f0fdf4', border:'1px solid #d1fae5', borderRadius:'4px 14px 14px 14px', padding:'10px 14px', fontSize:13, color:'#1b4332', lineHeight:1.55, maxWidth:220 },
  chatUserRow: { display:'flex', justifyContent:'flex-end' },
  chatUserBubble: { background:'linear-gradient(135deg,#2d6a4f,#40916c)', color:'#fff', borderRadius:'14px 4px 14px 14px', padding:'10px 14px', fontSize:13, maxWidth:200 },
  typingDot: { width:8, height:8, borderRadius:'50%', background:'#74c69d', display:'inline-block', animation:'tdot 1.2s infinite' },
  chatCardFooter: { padding:'12px 16px', borderTop:'1px solid #f3f4f6' },
  chatInputFake: { display:'flex', alignItems:'center', background:'#f9fafb', borderRadius:10, padding:'10px 14px', border:'1px solid #e5e7eb' },
  chatMicIcon: { marginLeft:'auto', fontSize:16 },

  /* Stats */
  statsStrip: { display:'flex', justifyContent:'center', alignItems:'center', flexWrap:'wrap', gap:0, background:'linear-gradient(135deg,#1b4332,#2d6a4f)', padding:'28px 48px' },
  statItem: { display:'flex', flexDirection:'column', alignItems:'center', gap:5, padding:'0 48px' },
  statDivider: { width:1, height:40, background:'rgba(255,255,255,.15)' },
  statIcon: { fontSize:26 },
  statNum: { fontFamily:"'Space Grotesk',sans-serif", fontSize:30, fontWeight:800, color:'#fff', lineHeight:1 },
  statLabel: { fontSize:12, color:'#95d5b2', fontWeight:500, marginTop:2 },

  /* Ticker */
  tickerWrap: { display:'flex', alignItems:'center', background:'#f0fdf4', borderTop:'1px solid #d1fae5', borderBottom:'1px solid #d1fae5', padding:'10px 0', overflow:'hidden' },
  tickerLabel: { flexShrink:0, padding:'0 20px', fontSize:13, fontWeight:700, color:'#2d6a4f', borderRight:'1px solid #d1fae5' },
  tickerTrack: { flex:1, overflow:'hidden' },
  tickerInner: { display:'flex', gap:10, width:'max-content', animation:'ticker 24s linear infinite', paddingLeft:16 },
  tickerChip: { background:'#fff', border:'1.5px solid #b7e4c7', borderRadius:20, padding:'5px 16px', fontSize:13.5, color:'#1b4332', fontFamily:"'Tiro Telugu','DM Sans',sans-serif", fontWeight:500, whiteSpace:'nowrap' },

  /* Features */
  featSection: { padding:'90px 48px', maxWidth:1200, margin:'0 auto' },
  sectionHead: { textAlign:'center', marginBottom:52 },
  sectionPill: { display:'inline-block', background:'#d8f3dc', color:'#1b4332', padding:'6px 20px', borderRadius:40, fontSize:13, fontWeight:700, marginBottom:16 },
  sectionH2: { fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(26px,4vw,38px)', fontWeight:800, color:'#0f172a', marginBottom:12, letterSpacing:'-.5px' },
  sectionSub: { fontSize:16, color:'#64748b', maxWidth:480, margin:'0 auto', lineHeight:1.65 },
  featGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:18 },
  featCard: { background:'#fff', borderRadius:20, padding:'26px 22px', border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(15,23,42,.06)', cursor:'default', transition:'all .25s' },
  featCardHover: { transform:'translateY(-5px)', boxShadow:'0 12px 32px rgba(27,67,50,.14)', border:'1px solid transparent' },
  featIconWrap: { width:52, height:52, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:14 },
  featIcon: { fontSize:26 },
  featTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:15, fontWeight:700, marginBottom:8, transition:'color .25s' },
  featDesc: { fontSize:13, color:'#64748b', lineHeight:1.65 },

  /* Testimonials */
  testiSection: { background:'linear-gradient(135deg,#0f2d1e 0%,#1b4332 50%,#0f2d1e 100%)', padding:'90px 48px', textAlign:'center', position:'relative', overflow:'hidden' },
  testiGlow: { position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(64,145,108,.20) 0%,transparent 70%)', pointerEvents:'none' },
  testiCard: { background:'rgba(255,255,255,.07)', backdropFilter:'blur(20px)', borderRadius:24, padding:'40px 48px', maxWidth:620, margin:'0 auto', border:'1px solid rgba(255,255,255,.12)', position:'relative' },
  testiQuote: { position:'absolute', top:-10, left:24, fontSize:80, color:'rgba(255,255,255,.10)', fontFamily:'serif', lineHeight:1 },
  testiText: { fontSize:19, color:'#fff', lineHeight:1.75, marginBottom:24, fontStyle:'italic', position:'relative' },
  testiFooter: { display:'flex', alignItems:'center', justifyContent:'center', gap:14, marginBottom:20 },
  testiCrop: { fontSize:36 },
  testiName: { color:'#d8f3dc', fontWeight:700, fontSize:15 },
  testiLoc: { color:'#74c69d', fontSize:13, marginTop:3 },
  testiDots: { display:'flex', justifyContent:'center', gap:8 },
  testiDot: { width:8, height:8, borderRadius:'50%', background:'rgba(255,255,255,.25)', border:'none', cursor:'pointer', transition:'all .3s', padding:0 },
  testiDotOn: { width:26, borderRadius:4, background:'#fff' },

  /* How */
  howSection: { padding:'90px 48px', maxWidth:1000, margin:'0 auto' },
  howGrid: { display:'flex', gap:0, justifyContent:'center', flexWrap:'wrap', position:'relative' },
  howCard: { background:'#fff', borderRadius:20, padding:'36px 30px', textAlign:'center', border:'1px solid #f1f5f9', boxShadow:'0 2px 16px rgba(15,23,42,.06)', flex:'1 1 260px', maxWidth:320, position:'relative', margin:'0 12px' },
  howStepNum: { position:'absolute', top:-18, left:'50%', transform:'translateX(-50%)', background:'linear-gradient(135deg,#1b4332,#2d6a4f)', color:'#fff', width:36, height:36, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:16, boxShadow:'0 4px 12px rgba(27,67,50,.35)' },
  howEmoji: { fontSize:44, marginBottom:14, marginTop:8 },
  howTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332', marginBottom:10 },
  howDesc: { fontSize:14, color:'#64748b', lineHeight:1.65 },
  howArrow: { position:'absolute', top:'50%', right:-22, transform:'translateY(-50%)', fontSize:22, color:'#d1fae5', fontWeight:700 },

  /* Final CTA */
  finalCta: { background:'linear-gradient(135deg,#f0fdf4,#fefce8)', padding:'80px 48px' },
  finalCtaInner: { maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', gap:48, flexWrap:'wrap' },
  finalCtaLeft: { flex:'1 1 380px' },
  finalCtaH2: { fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(24px,4vw,38px)', fontWeight:800, color:'#1b4332', marginBottom:12, letterSpacing:'-.5px' },
  finalCtaP: { fontSize:16, color:'#64748b', marginBottom:28 },
  finalCtaActions: { display:'flex', gap:14, flexWrap:'wrap' },
  finalCtaBtn: { padding:'15px 32px', borderRadius:14, border:'none', background:'linear-gradient(135deg,#1b4332,#2d6a4f)', color:'#fff', fontSize:16, fontWeight:700, cursor:'pointer', boxShadow:'0 8px 28px rgba(27,67,50,.3)' },
  finalCtaBtnSecondary: { padding:'15px 26px', borderRadius:14, border:'2px solid #2d6a4f', background:'transparent', color:'#2d6a4f', fontSize:16, fontWeight:600, cursor:'pointer' },
  finalCtaRight: { flex:'1 1 320px', display:'flex', flexWrap:'wrap', gap:10 },
  finalFeatureChip: { background:'#fff', border:'1.5px solid #d1fae5', borderRadius:12, padding:'9px 16px', fontSize:13, fontWeight:600, color:'#1b4332', boxShadow:'0 2px 8px rgba(27,67,50,.06)' },

  /* Footer */
  footer: { background:'#0f2d1e', padding:'36px 48px 24px' },
  footerTop: { display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16, marginBottom:20, paddingBottom:20, borderBottom:'1px solid rgba(255,255,255,.08)' },
  footerBrand: { display:'flex', alignItems:'center', gap:8 },
  footerBrandText: { fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:'#fff' },
  footerLinks: { display:'flex', gap:24, flexWrap:'wrap' },
  footerLink: { fontSize:13, color:'#52796f', cursor:'pointer', transition:'color .2s' },
  footerBottom: { textAlign:'center' },
  footerCopy: { fontSize:12, color:'#374151', color:'#4a7c66', lineHeight:1.8 },
};
