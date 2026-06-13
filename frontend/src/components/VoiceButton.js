import React, { useState, useEffect, useRef } from 'react';

export default function VoiceButton({ onResult, language, disabled }) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const [pulse, setPulse] = useState(false);
  const recogRef = useRef(null);
  const isTe = language === 'te';

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) setSupported(true);
  }, []);

  const toggle = () => {
    if (listening) { stop(); return; }
    start();
  };

  const start = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const rec = new SpeechRecognition();
    // Try Telugu first, fallback to 'en-IN'
    rec.lang = isTe ? 'te-IN' : 'en-IN';
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => { setListening(true); setPulse(true); };
    rec.onend   = () => { setListening(false); setPulse(false); };
    rec.onerror = (e) => {
      setListening(false); setPulse(false);
      if (e.error === 'not-allowed') alert(isTe ? 'మైక్ అనుమతి ఇవ్వండి' : 'Please allow microphone access');
    };
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      if (transcript) onResult(transcript);
    };

    recogRef.current = rec;
    rec.start();
  };

  const stop = () => {
    recogRef.current?.stop();
    setListening(false); setPulse(false);
  };

  if (!supported) return null;

  return (
    <button
      onClick={toggle}
      disabled={disabled}
      title={isTe ? (listening ? 'ఆపండి' : 'మాట్లాడండి') : (listening ? 'Stop' : 'Speak')}
      style={{
        ...styles.btn,
        background: listening ? 'linear-gradient(135deg,#ef4444,#dc2626)' : 'linear-gradient(135deg,#2d6a4f,#40916c)',
        boxShadow: pulse ? '0 0 0 6px rgba(239,68,68,0.25)' : '0 2px 8px rgba(45,106,79,0.3)',
        animation: pulse ? 'voicePulse 1s infinite' : 'none',
        opacity: disabled ? 0.45 : 1,
      }}
    >
      {listening ? '⏹' : '🎤'}
      <style>{`
        @keyframes voicePulse {
          0%   { box-shadow: 0 0 0 0 rgba(239,68,68,0.4); }
          70%  { box-shadow: 0 0 0 10px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
      `}</style>
    </button>
  );
}

const styles = {
  btn: {
    width: 48, height: 48, borderRadius: 14, border: 'none',
    color: '#fff', fontSize: 18, cursor: 'pointer', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.2s',
  }
};
