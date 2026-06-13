import React, { useState, useEffect } from 'react';

const TOUR_KEY = 'krishi_tour_done';

const steps = [
  {
    title: 'Welcome to Krishi Mitra! 🌱',
    titleTE: 'కృషి మిత్రకు స్వాగతం! 🌱',
    desc: 'Your AI-powered farming assistant that understands Telugu and English. Let\'s take a quick tour!',
    descTE: 'మీ AI వ్యవసాయ సహాయకుడు తెలుగు మరియు ఇంగ్లీష్ అర్థం చేసుకుంటాడు. త్వరిత పర్యటన చేద్దాం!',
    icon: '🌱', target: null, position: 'center',
  },
  {
    title: 'AI Chat 💬',
    titleTE: 'AI చాట్ 💬',
    desc: 'Ask anything about farming! Type in Telugu or English. Try: "Which crop for black soil?" or "వరి పురుగులకు ఏమి చేయాలి?"',
    descTE: 'వ్యవసాయం గురించి ఏదైనా అడగండి! తెలుగులో లేదా ఇంగ్లీష్ లో టైప్ చేయండి.',
    icon: '💬', target: 'chat-tab', position: 'bottom',
  },
  {
    title: 'Voice Input 🎤',
    titleTE: 'వాయిస్ ఇన్‌పుట్ 🎤',
    desc: 'Press the microphone button to speak your question instead of typing!',
    descTE: 'టైప్ చేయకుండా మైక్ బటన్ నొక్కి మాట్లాడండి!',
    icon: '🎤', target: 'voice-btn', position: 'top',
  },
  {
    title: 'Disease Scanner 📸',
    titleTE: 'వ్యాధి స్కానర్ 📸',
    desc: 'Upload a photo of a diseased leaf → AI diagnoses the disease and suggests treatment instantly.',
    descTE: 'వ్యాధి ఆకు ఫోటో అప్‌లోడ్ చేయండి → AI వెంటనే వ్యాధి నిర్ధారించి చికిత్స సూచిస్తుంది.',
    icon: '📸', target: 'scanner-tab', position: 'bottom',
  },
  {
    title: 'Yield Calculator 📊',
    titleTE: 'దిగుబడి కాలిక్యులేటర్ 📊',
    desc: 'Enter your land size → Get expected yield, revenue and profit estimate before sowing!',
    descTE: 'మీ భూమి పరిమాణం నమోదు చేయండి → విత్తే ముందే దిగుబడి, ఆదాయం అంచనా పొందండి!',
    icon: '📊', target: 'calculator-tab', position: 'bottom',
  },
  {
    title: 'Price Trends 📈',
    titleTE: 'ధర ట్రెండ్లు 📈',
    desc: 'View 12-month price history charts for all crops. Know the best time to sell!',
    descTE: 'అన్ని పంటల 12 నెలల ధర చరిత్ర చూడండి. అమ్మడానికి ఉత్తమ సమయం తెలుసుకోండి!',
    icon: '📈', target: 'prices-tab', position: 'bottom',
  },
  {
    title: 'Farmer Profile 👤',
    titleTE: 'రైతు ప్రొఫైల్ 👤',
    desc: 'Save your soil type, land size & location. AI will remember and give personalized advice!',
    descTE: 'మీ నేల రకం, భూమి పరిమాణం & స్థానం సేవ్ చేయండి. AI వ్యక్తిగతీకరించిన సలహా ఇస్తుంది!',
    icon: '👤', target: 'profile-tab', position: 'bottom',
  },
  {
    title: 'Language Toggle 🌐',
    titleTE: 'భాష మార్పు 🌐',
    desc: 'Switch between Telugu and English anytime using EN / తె buttons in the top bar.',
    descTE: 'ఎప్పుడైనా EN / తె బటన్లు ఉపయోగించి తెలుగు మరియు ఇంగ్లీష్ మధ్య మారండి.',
    icon: '🌐', target: null, position: 'top',
  },
  {
    title: "You're all set! 🎉",
    titleTE: 'మీరు సిద్ధంగా ఉన్నారు! 🎉',
    desc: 'Start chatting with your AI farming assistant. Ask about crops, pests, prices, weather — anything!',
    descTE: 'మీ AI వ్యవసాయ సహాయకుడితో చాట్ మొదలుపెట్టండి. పంటలు, పురుగులు, ధరలు — ఏదైనా అడగండి!',
    icon: '🎉', target: null, position: 'center',
  },
];

export default function OnboardingTour({ language, onComplete }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const isTe = language === 'te';

  useEffect(() => {
    const done = localStorage.getItem(TOUR_KEY);
    if (!done) setTimeout(() => setVisible(true), 1500);
  }, []);

  const next = () => {
    if (step < steps.length - 1) setStep(s => s + 1);
    else complete();
  };

  const prev = () => setStep(s => Math.max(0, s - 1));

  const complete = () => {
    localStorage.setItem(TOUR_KEY, 'done');
    setVisible(false);
    if (onComplete) onComplete();
  };

  const skip = () => complete();

  if (!visible) return null;

  const current = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        {/* Progress bar */}
        <div style={s.progressBar}>
          <div style={{ ...s.progressFill, width: `${progress}%` }} />
        </div>

        {/* Step indicator */}
        <div style={s.stepIndicator}>
          {steps.map((_, i) => (
            <div key={i} style={{ ...s.stepDot, ...(i === step ? s.stepDotActive : i < step ? s.stepDotDone : {}) }}
              onClick={() => setStep(i)} />
          ))}
        </div>

        {/* Icon */}
        <div style={s.iconWrap}>
          <span style={s.icon}>{current.icon}</span>
        </div>

        {/* Content */}
        <h2 style={s.title}>{isTe ? current.titleTE : current.title}</h2>
        <p style={s.desc}>{isTe ? current.descTE : current.desc}</p>

        {/* Step count */}
        <div style={s.count}>
          {isTe ? `${step + 1} / ${steps.length}` : `Step ${step + 1} of ${steps.length}`}
        </div>

        {/* Actions */}
        <div style={s.actions}>
          {step > 0 && (
            <button style={s.prevBtn} onClick={prev}>
              ← {isTe ? 'వెనక్కి' : 'Back'}
            </button>
          )}
          <div style={{ flex: 1 }} />
          <button style={s.skipBtn} onClick={skip}>
            {isTe ? 'దాటవేయి' : 'Skip Tour'}
          </button>
          <button style={s.nextBtn} onClick={next}>
            {step === steps.length - 1
              ? (isTe ? '🚀 ప్రారంభించు' : '🚀 Get Started')
              : (isTe ? 'తర్వాత →' : 'Next →')}
          </button>
        </div>
      </div>
    </div>
  );
}

// Hook to re-trigger tour
export function useResetTour() {
  return () => localStorage.removeItem(TOUR_KEY);
}

const s = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 9999,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 20, backdropFilter: 'blur(4px)',
    animation: 'fadeIn .3s ease',
  },
  modal: {
    background: 'var(--bg-card, #fff)', borderRadius: 24, padding: '32px 28px',
    maxWidth: 440, width: '100%',
    boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
    border: '1px solid var(--border, #e5e7eb)',
    animation: 'slideUp .3s ease',
    position: 'relative', overflow: 'hidden',
  },
  progressBar: {
    position: 'absolute', top: 0, left: 0, right: 0, height: 4,
    background: 'var(--border, #e5e7eb)',
  },
  progressFill: {
    height: '100%', background: 'linear-gradient(90deg, #2d6a4f, #40916c)',
    borderRadius: 2, transition: 'width 0.4s ease',
  },
  stepIndicator: {
    display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 24, marginTop: 8,
  },
  stepDot: {
    width: 8, height: 8, borderRadius: '50%',
    background: 'var(--border, #e5e7eb)', cursor: 'pointer', transition: 'all .3s',
  },
  stepDotActive: { background: '#2d6a4f', width: 24, borderRadius: 4 },
  stepDotDone: { background: '#74c69d' },
  iconWrap: {
    width: 80, height: 80, borderRadius: '50%',
    background: 'linear-gradient(135deg, #d8f3dc, #b7e4c7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 20px', fontSize: 40,
  },
  icon: { lineHeight: 1 },
  title: {
    fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 800,
    color: 'var(--text-primary, #1b4332)', textAlign: 'center', marginBottom: 12,
  },
  desc: {
    fontSize: 15, color: 'var(--text-muted, #6b7280)', textAlign: 'center',
    lineHeight: 1.7, marginBottom: 20,
    fontFamily: "'Tiro Telugu', 'DM Sans', sans-serif",
  },
  count: {
    textAlign: 'center', fontSize: 12, color: 'var(--text-muted, #9ca3af)',
    marginBottom: 20, fontWeight: 600,
  },
  actions: { display: 'flex', gap: 8, alignItems: 'center' },
  prevBtn: {
    padding: '10px 16px', borderRadius: 10, border: '1.5px solid var(--border, #d1d5db)',
    background: 'transparent', color: 'var(--text-muted, #6b7280)',
    fontSize: 14, fontWeight: 600, cursor: 'pointer',
  },
  skipBtn: {
    padding: '10px 14px', borderRadius: 10, border: 'none',
    background: 'transparent', color: 'var(--text-muted, #9ca3af)',
    fontSize: 13, cursor: 'pointer',
  },
  nextBtn: {
    padding: '11px 20px', borderRadius: 10, border: 'none',
    background: 'linear-gradient(135deg, #2d6a4f, #40916c)',
    color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(45,106,79,0.3)',
  },
};
