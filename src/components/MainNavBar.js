import React, { useState, useRef, useEffect } from 'react';
import { t } from '../i18n';

const navTabs = [
  { key: 'ecommerce', label: t('E-commerce') },
  { key: 'chatbot', label: t('AI Chatbot') },
  { key: 'crop', label: t('Crop Prediction') },
  { key: 'videos', label: t('Videos') },
];

const drawerItems = [
  { key: 'orders', label: t('Orders') },
  { key: 'support', label: t('Support') },
  { key: 'help', label: t('Help') },
  { key: 'settings', label: t('Settings') },
];

export default function MainNavBar({ onTabChange, onLogout }) {
  const [active, setActive] = useState('ecommerce');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef();

  // Close drawer on outside click or Escape
  useEffect(() => {
    function handleClick(e) {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        setDrawerOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setDrawerOpen(false);
    }
    if (drawerOpen) {
      document.addEventListener('mousedown', handleClick);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [drawerOpen]);

  // Helper: handle logout
  const handleLogoutClick = () => {
    setDrawerOpen(false);
    if (onLogout) onLogout();
    else window.location.reload(); // fallback: reload to landing
  };

  return (
    <>
      <nav style={{
        width: '100vw',
        minWidth: 1200,
        background: '#222',
        display: 'flex',
        alignItems: 'center',
        padding: 0,
        height: 52,
        boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
        zIndex: 99,
        position: 'relative',
      }}>
        {/* Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <button
            aria-label="Open menu"
            style={{
              background: 'none',
              border: 'none',
              padding: '0 24px',
              height: '100%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              outline: 'none',
            }}
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect y="6" width="28" height="3.2" rx="1.6" fill="#fff" />
              <rect y="13" width="28" height="3.2" rx="1.6" fill="#fff" />
              <rect y="20" width="28" height="3.2" rx="1.6" fill="#fff" />
            </svg>
          </button>
        </div>
        {/* Tabs: evenly spaced */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flex: 1,
          height: '100%',
          justifyContent: 'space-evenly',
        }}>
          {navTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => { setActive(tab.key); onTabChange && onTabChange(tab.key); }}
              style={{
                background: active === tab.key ? '#fff' : 'transparent',
                color: active === tab.key ? '#222' : '#fff',
                border: 'none',
                borderRadius: 6,
                fontWeight: 700,
                fontSize: 16,
                padding: '8px 22px',
                cursor: 'pointer',
                transition: 'background 0.15s, color 0.15s',
                outline: 'none',
                minWidth: 120,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
      {/* Side Drawer Overlay */}
      {drawerOpen && (
        <>
          {/* Overlay */}
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.55)',
            zIndex: 200,
          }} />
          {/* Drawer */}
          <aside
            ref={drawerRef}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: 340,
              maxWidth: '90vw',
              height: '100vh',
              background: '#fff',
              boxShadow: '2px 0 16px rgba(0,0,0,0.18)',
              zIndex: 210,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              background: '#232f3e',
              color: '#fff',
              padding: '20px 20px 16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontWeight: 700,
              fontSize: 18,
              position: 'relative',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Profile Icon */}
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="#fff" fillOpacity="0.18" />
                  <circle cx="16" cy="13" r="6" fill="#fff" fillOpacity="0.7" />
                  <ellipse cx="16" cy="25" rx="8" ry="5" fill="#fff" fillOpacity="0.7" />
                </svg>
                <span>Hello, Kishan B M</span>
              </div>
              <button
                aria-label="Close menu"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  fontSize: 28,
                  cursor: 'pointer',
                  position: 'absolute',
                  right: 12,
                  top: 10,
                  lineHeight: 1,
                }}
                onClick={() => setDrawerOpen(false)}
              >
                &times;
              </button>
            </div>
            {/* Drawer Content: Orders, Support, Help, Settings */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 0 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {drawerItems.map(item => (
                <div
                  key={item.key}
                  style={{
                    padding: '12px 0',
                    color: '#222',
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: 'pointer',
                    borderRadius: 6,
                    transition: 'background 0.13s',
                  }}
                  onMouseOver={e => e.currentTarget.style.background = '#f5f5f5'}
                  onMouseOut={e => e.currentTarget.style.background = 'none'}
                >
                  {item.label}
                </div>
              ))}
            </div>
            {/* Logout at bottom, inside drawer with padding */}
            <div style={{
              width: '100%',
              borderTop: '1px solid #eee',
              background: '#fff',
              padding: '18px 24px',
              textAlign: 'left',
              boxSizing: 'border-box',
            }}>
              <button
                onClick={handleLogoutClick}
                style={{
                  background: '#f44336',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 16,
                  padding: '10px 0',
                  cursor: 'pointer',
                  width: '100%',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  margin: 0,
                }}
              >
                Logout
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
