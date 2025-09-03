import React from "react";
import { t } from "../i18n";
import LanguageSelector from "./LanguageSelector";

export default function AppHeader({ user, cartCount = 0, notifications = 0 }) {
  return (
    <header
      style={{
        width: "100%",
        background: "#fff",
        boxShadow: "0 2px 12px rgba(38,87,66,0.07)",
        padding: "0 40px",
        height: 90,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Left: Logo & Amazon-style Location */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontWeight: 800, fontSize: 28, color: "#257341", letterSpacing: 1, marginLeft: 2 }}>
          KisanVista
        </span>
        {/* Amazon-style location */}
        <div style={{ display: 'flex', alignItems: 'center', marginLeft: 10, cursor: 'pointer' }}>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" style={{ marginRight: 4 }}>
            <path d="M12 2C7.03 2 3 6.03 3 11c0 5.25 7.05 10.47 8.13 11.23a1 1 0 0 0 1.13 0C13.95 21.47 21 16.25 21 11c0-4.97-4.03-9-9-9Zm0 13.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z" fill="#257341"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: 13, color: '#444', fontWeight: 500 }}>Delivering to Hubballi 580024</span>
            <span style={{ fontSize: 12, color: '#257341', fontWeight: 700 }}>Update location</span>
          </div>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder={t("search_placeholder") || "What are you looking for today?"}
          style={{
            width: 700,
            maxWidth: "100%",
            padding: "16px 32px",
            borderRadius: 30,
            border: "1.5px solid #d2e5d2",
            fontSize: 20,
            outline: "none",
            background: "#f7faf7",
            color: "#257341",
            fontWeight: 500,
            boxShadow: "0 2px 8px rgba(38,87,66,0.04)",
          }}
        />
      </div>

      {/* Right: Language, Notifications, Cart */}
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        {/* Amazon-style LanguageSelector (flag + code) */}
        <LanguageSelector amazonStyle />
        {/* Notifications */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
            <path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z" stroke="#257341" strokeWidth="1.7" fill="none"/>
          </svg>
          {notifications > 0 && (
            <span style={{
              position: "absolute",
              top: 2,
              right: 2,
              background: "#ff5252",
              color: "#fff",
              borderRadius: "50%",
              fontSize: 13,
              minWidth: 18,
              height: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              padding: "0 5px",
              border: "2px solid #fff"
            }}>
              {notifications}
            </span>
          )}
        </div>
        {/* Amazon-style Cart */}
        <div style={{ position: "relative", cursor: "pointer", display: 'flex', alignItems: 'center' }}>
          <svg width="34" height="34" fill="none" viewBox="0 0 24 24">
            <path d="M6 6h15l-1.5 9h-13z" stroke="#257341" strokeWidth="1.7" fill="none"/>
            <circle cx="9" cy="20" r="1.5" fill="#257341"/>
            <circle cx="18" cy="20" r="1.5" fill="#257341"/>
          </svg>
          <span style={{
            position: 'absolute',
            right: 7,
            top: 13,
            background: '#ff9900',
            color: '#fff',
            borderRadius: '50%',
            fontSize: 14,
            minWidth: 22,
            height: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            border: '2px solid #fff',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
          }}>{cartCount}</span>
        </div>
      </div>
    </header>
  );
}
