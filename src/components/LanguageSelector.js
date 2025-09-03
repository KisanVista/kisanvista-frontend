// LanguageSelector.js

import React, { useState, useRef, useEffect } from 'react';
import { getCurrentLang, setLang } from '../i18n';

const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'ಕ' }, // Kannada letter Ka
];

export default function LanguageSelector({ amazonStyle }) {
  const [open, setOpen] = useState(false);
  const current = getCurrentLang();
  const ref = useRef();

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  // India flag SVG
  // Correct India flag: saffron (top), white (middle), green (bottom)
  const indiaFlag = (
    <svg width="22" height="16" viewBox="0 0 22 16" style={{ marginRight: 6, borderRadius: 2, boxShadow: '0 1px 2px #ccc' }}>
      <rect y="0" width="22" height="5.33" fill="#ff9933"/>
      <rect y="5.33" width="22" height="5.33" fill="#fff"/>
      <rect y="10.66" width="22" height="5.34" fill="#138808"/>
      <circle cx="11" cy="8" r="2.1" fill="#008"/>
      <circle cx="11" cy="8" r="1.5" fill="#fff"/>
      <g stroke="#008" strokeWidth="0.2">
        {[...Array(24)].map((_, i) => (
          <line key={i} x1="11" y1="8" x2={11 + 2.1 * Math.cos((i * 15 * Math.PI) / 180)} y2={8 + 2.1 * Math.sin((i * 15 * Math.PI) / 180)} />
        ))}
      </g>
    </svg>
  );

  return (
    <div ref={ref} style={{ position: 'relative', marginLeft: amazonStyle ? 0 : 16 }}>
      <button
        aria-label="Select language"
        onClick={() => setOpen((v) => !v)}
        style={amazonStyle ? {
          background: 'none',
          color: '#222',
          border: 'none',
          borderRadius: 4,
          padding: '0 10px',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15,
          outline: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          minHeight: 38,
        } : {
          background: '#eaf7ea',
          color: '#257341',
          border: 'none',
          borderRadius: 6,
          padding: '6px 14px',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15,
          outline: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {amazonStyle ? (
          <>
            {indiaFlag}
            <span style={{ fontWeight: 700, fontSize: 15 }}>
              {languages.find(l => l.code === current)?.short || current.toUpperCase()}
            </span>
            <svg width="12" height="12" viewBox="0 0 12 12" style={{ marginLeft: 2 }}><path d="M3 5l3 3 3-3" stroke="#257341" strokeWidth="1.5" fill="none"/></svg>
          </>
        ) : (
          <>
            {/* Language icon (globe) */}
            <svg width="18" height="18" fill="none" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" stroke="#257341" strokeWidth="2"/><path d="M2 10h16M10 2c2.5 2.5 2.5 13.5 0 16M10 2c-2.5 2.5-2.5 13.5 0 16" stroke="#257341" strokeWidth="1.2"/></svg>
            {languages.find(l => l.code === current)?.label || 'English'}
            <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 5l3 3 3-3" stroke="#257341" strokeWidth="1.5" fill="none"/></svg>
          </>
        )}
      </button>
      {open && (
        <div style={{
          position: 'absolute',
          top: '110%',
          left: 0,
          background: '#fff',
          border: '1px solid #e0e0e0',
          borderRadius: 8,
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
          minWidth: 120,
          zIndex: 100,
        }}>
          {languages.map((lang) => (
            <div
              key={lang.code}
              onClick={() => { setLang(lang.code); setOpen(false); }}
              style={{
                padding: '10px 16px',
                cursor: 'pointer',
                color: current === lang.code ? '#fff' : '#257341',
                background: current === lang.code ? '#257341' : 'transparent',
                fontWeight: current === lang.code ? 700 : 500,
                borderRadius: 6,
                fontSize: 15,
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              {lang.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
