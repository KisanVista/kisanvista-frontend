import React from 'react';

import logo from '../assets/kisanvista-logo.png';
import LanguageSelector from './LanguageSelector';
import { t } from '../i18n';

const Header = ({ onLoginClick, isLoggedIn, cartCount = 2, notifications = 1 }) => (
  <header style={{
    width: '100vw',
    minWidth: 1200,
    maxWidth: 'none',
    background: '#fff',
    boxShadow: '0 2px 12px rgba(38,87,66,0.07)',
    padding: '0 16px 0 40px',
    minHeight: 90,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxSizing: 'border-box',
    gap: 12,
    flexWrap: 'nowrap',
    overflow: 'visible',
  }}>
    {/* Left: Logo & Amazon-style Location */}
  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flexShrink: 0 }}>
      <img
        src={logo}
        alt="KisanVista Logo"
        style={{ height: 48, width: 'auto', marginRight: 6 }}
      />
      <span style={{ fontWeight: 800, fontSize: 28, color: "#257341", letterSpacing: 1, marginLeft: 2 }}>
        KisanVista
      </span>
      {/* Amazon-style location */}
      <div style={{ position: 'relative', marginLeft: 24, cursor: 'pointer', zIndex: 100, overflow: 'visible', minHeight: 44, display: 'flex', alignItems: 'center', paddingTop: 2, paddingBottom: 2 }}
        onMouseEnter={e => e.currentTarget.classList.add('header-hover-box')}
        onMouseLeave={e => e.currentTarget.classList.remove('header-hover-box')}>
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" style={{ marginRight: 4, display: 'block' }}>
          <path d="M12 2C7.03 2 3 6.03 3 11c0 5.25 7.05 10.47 8.13 11.23a1 1 0 0 0 1.13 0C13.95 21.47 21 16.25 21 11c0-4.97-4.03-9-9-9Zm0 13.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z" fill="#257341"/>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontSize: 13, color: '#444', fontWeight: 500 }}>{t('Delivering to')} Chikkaballapur 562104</span>
          <span style={{ fontSize: 12, color: '#257341', fontWeight: 700 }}>{t('Update location')}</span>
        </div>
      </div>
    </div>

    {/* Center: Search Bar */}
  <div style={{ display: "flex", justifyContent: "center", minWidth: 0, flexShrink: 0, position: 'relative' }}>
    <input
      type="text"
      placeholder={t("search for pesticides, fertilizers, others ") || "What are you looking for today?"}
      style={{
        width: 550,
        maxWidth: "100%",
        padding: "12px 22px 12px 22px",
        borderRadius: 24,
        border: "1.5px solid #d2e5d2",
        fontSize: 16,
        outline: "none",
        background: "#f7faf7",
        color: "#257341",
        fontWeight: 500,
        boxShadow: "0 2px 8px rgba(38,87,66,0.04)",
      }}
    />
    <svg width="22" height="22" viewBox="0 0 24 24" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
      <circle cx="11" cy="11" r="8" stroke="#257341" strokeWidth="1.5" fill="none"/>
      <line x1="17" y1="17" x2="21" y2="21" stroke="#257341" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  </div>

    {/* Right: All controls grouped except logo and name */}
  <div style={{ display: "flex", alignItems: "center", paddingRight: 12, minWidth: 0, justifyContent: 'flex-end', flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {/* LanguageSelector with tooltip */}
        <div style={{ position: 'relative', marginLeft: 0, zIndex: 100, overflow: 'visible' }}
          onMouseEnter={e => e.currentTarget.classList.add('header-hover-box')}
          onMouseLeave={e => e.currentTarget.classList.remove('header-hover-box')}>
          <LanguageSelector amazonStyle />
          {/* No tooltip, only hover box effect */}
        </div>
        {/* Notification bell with tooltip */}
        <div style={{ position: "relative", cursor: "pointer", marginLeft: 6, display: 'flex', alignItems: 'center', zIndex: 100, overflow: 'visible' }}
          onMouseEnter={e => e.currentTarget.classList.add('header-hover-box')}
          onMouseLeave={e => e.currentTarget.classList.remove('header-hover-box')}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            <path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z" stroke="#257341" strokeWidth="1.5" fill="none"/>
          </svg>
          {notifications > 0 && (
            <span style={{
              position: 'absolute',
              top: 0,
              right: 0,
              minWidth: 9,
              height: 9,
              background: '#ff5252',
              color: '#fff',
              borderRadius: '50%',
              fontSize: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              border: '1.2px solid #fff',
              lineHeight: '9px',
              zIndex: 2
            }}>{notifications}</span>
          )}
        </div>
        {/* Cart icon with tooltip */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', zIndex: 100, overflow: 'visible' }}
          onMouseEnter={e => e.currentTarget.classList.add('header-hover-box')}
          onMouseLeave={e => e.currentTarget.classList.remove('header-hover-box')}>
          <a href="#" aria-label="cart" style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            color: 'inherit',
            position: 'relative',
            minWidth: 48,
            marginLeft: 6
          }}>
            <div id="nav-cart-count-container" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <svg width="32" height="28" viewBox="0 0 32 28" style={{ zIndex: 1 }}>
                {/* Hand-holding bar/handle */}
                <rect x="2.5" y="4.5" width="6" height="2.5" rx="1.2" fill="#000" />
                {/* Cart body, open top (no top line), thick black lines */}
                <polyline points="5,7 11,20 25,20" fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
                <polyline points="5,7 27,7 25,20" fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
                {/* Wheels */}
                <circle cx="13" cy="24" r="2.5" fill="#000" />
                <circle cx="23" cy="24" r="2.5" fill="#000" />
              </svg>
            </div>
            <div id="nav-cart-text-container" style={{ display: 'flex', flexDirection: 'column', marginLeft: 6 }}>
              <span aria-hidden="true" style={{ fontSize: 10, color: '#888', lineHeight: 1 }}> </span>
              <span aria-hidden="true" style={{ fontSize: 14, color: '#222', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
                Cart
                <svg width="9" height="9" viewBox="0 0 10 10" style={{ marginLeft: 2 }}><path d="M3 4l2 2 2-2" stroke="#888" strokeWidth="1.1" fill="none"/></svg>
              </span>
            </div>
          </a>
          {/* No tooltip, only hover box effect */}
        </div>
      </div>
    </div>
  </header>
);

export default Header;