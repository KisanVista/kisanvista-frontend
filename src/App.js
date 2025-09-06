import React, { useState } from 'react';
import { t } from './i18n';
import LanguageSelector from './components/LanguageSelector';
import './App.css';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import MainDashboard from './components/MainDashboard';
import MainNavBar from './components/MainNavBar';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProductDetail from './components/ProductDetail';


function App() {
  const [authMode, setAuthMode] = useState('login');
  const [showAuthPanel, setShowAuthPanel] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuthPanel(true);
  };

  const handleCloseAuthPanel = () => {
    setShowAuthPanel(false);
    setAuthMode('login');
  };

  const handleRegistrationSuccess = () => {
    setAuthMode('login');
  };

  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setShowAuthPanel(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    setShowAuthPanel(false);
    setAuthMode('login');
  };

  // Helper: check if AI Chatbot is active (listen for changes)
  const [isChatbotActive, setIsChatbotActive] = useState(sessionStorage.getItem('activeTab') === 'chatbot');
  React.useEffect(() => {
    const handler = () => setIsChatbotActive(sessionStorage.getItem('activeTab') === 'chatbot');
    window.addEventListener('activeTabChanged', handler);
    return () => window.removeEventListener('activeTabChanged', handler);
  }, []);

  // New component for the logged-in content and routing
  const LoggedInRoutes = () => {
    const isChatbot = sessionStorage.getItem('activeTab') === 'chatbot';
    
    return (
      <div className="app-main-bg" style={{ width: '100vw', overflowX: 'auto' }}>
        <div style={{ minWidth: 1000, width: 'max-content' }}>
          <Header onLoginClick={handleLoginClick} onLogout={handleLogout} isLoggedIn={isLoggedIn} />
          {/* Main content area for logged-in users */}
          <Routes>
            {/* Main dashboard page */}
            <Route path="/" element={<MainDashboard user={user} onLogout={handleLogout} />} />
            
            {/* Product Detail Page with a dynamic ID in the URL */}
            <Route path="/product/:id" element={<ProductDetail />} />
            
            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          {!isChatbot && <Footer />}
        </div>
      </div>
    );
  };

  // Render content based on login status
  return (
    <Router>
      {isLoggedIn ? (
        <LoggedInRoutes />
      ) : (
        <div className="app-main-bg hero-bg" style={{ width: '100vw', overflowX: 'auto' }}>
          <div style={{ minWidth: 1000, width: 'max-content' }}>
            {/* Landing Header: Logo left, Get Started & LanguageSelector right */}
            {/* ... (Your existing landing page code) ... */}
            <header style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 32px',
              height: 64,
              background: 'rgba(255,255,255,0.97)',
              boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
              position: 'relative',
              zIndex: 10,
              minWidth: 320,
              boxSizing: 'border-box',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <img src={require('./assets/kisanvista-logo.png')} alt="KisanVista Logo" style={{ height: 38, width: 'auto', flexShrink: 0 }} />
                <span style={{ fontWeight: 800, fontSize: 26, color: '#257341', letterSpacing: 1, whiteSpace: 'nowrap' }}>KisanVista</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                <LanguageSelector amazonStyle />
                <button
                  className="hero-cta-btn"
                  style={{ fontSize: 17, fontWeight: 700, padding: '8px 26px', borderRadius: 6, whiteSpace: 'nowrap', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}
                  onClick={() => { setAuthMode('signup'); setShowAuthPanel(true); }}
                >
                  Get Started
                </button>
              </div>
            </header>
            {/* Hero Section: full width, below header, with overlayed text and CTA */}
            <section className="hero-full">
              <img src={require('./assets/hero-farmer-phone.jpg')} alt="Hero Farmer" className="hero-full-image" />
              <div className="hero-overlay">
                <div className="hero-overlay-content">
                  <h1 className="hero-headline">{t('hero_headline')}</h1>
                  <p className="hero-subheadline">{t('hero_sub_headline')}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 8 }}>
                    <button
                      className="hero-cta-btn"
                      onClick={() => { setAuthMode('signup'); setShowAuthPanel(true); }}
                    >
                      {t('get_started_button')}
                    </button>
                  </div>
                </div>
              </div>
            </section>
            {/* Features Section */}
            <section className="features-section">
              <div className="features-grid">
                <div className="feature-card">
                  {/* Shopping Cart Icon SVG */}
                  <div className="feature-icon">
                    <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="#eaf7ea"/><path d="M12 12h2l2.68 12.39A2 2 0 0 0 18.62 26h8.76a2 2 0 0 0 1.94-1.61L32 16H16" stroke="#257341" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="19" cy="32" r="2" fill="#257341"/><circle cx="28" cy="32" r="2" fill="#257341"/></svg>
                  </div>
                  <h3 className="feature-title">{t('shop_quality_products')}</h3>
                  <p className="feature-desc">Access a wide range of certified pesticides, fertilizers, and seeds from trusted brands, all in one place.</p>
                </div>
                <div className="feature-card">
                  {/* Chat Bubble Icon SVG */}
                  <div className="feature-icon">
                    <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="#eaf7ea"/><path d="M12 18c0-3.31 3.13-6 7-6s7 2.69 7 6-3.13 6-7 6c-.7 0-1.38-.07-2.02-.2L12 28v-4.2C12.7 23.93 12 21.07 12 18Z" stroke="#257341" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 className="feature-title">{t('instant_expert_advice')}</h3>
                  <p className="feature-desc">Use our AI chat bot to get immediate answers to your farming questions, 24/7.</p>
                </div>
                <div className="feature-card">
                  {/* Play Button Icon SVG */}
                  <div className="feature-icon">
                    <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="#eaf7ea"/><polygon points="17,14 28,20 17,26" fill="#257341"/></svg>
                  </div>
                  <h3 className="feature-title">{t('learn_from_the_best')}</h3>
                  <p className="feature-desc">Watch curated videos on best farming practices, crop care, and market trends.</p>
                </div>
              </div>
            </section>
            {/* How It Works Section */}
            <section className="howitworks-section">
              <h2 className="howitworks-title">{t('how_it_works_title')}</h2>
              <div className="howitworks-grid">
                <div className="howitworks-step">
                  <div className="howitworks-icon">
                    {/* Magnifying Glass Icon */}
                    <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><circle cx="16" cy="16" r="8" stroke="#257341" strokeWidth="2"/><line x1="23.5" y1="23.5" x2="32" y2="32" stroke="#257341" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                  <h3 className="howitworks-step-title">{t('find_what_you_need')}</h3>
                  <p className="howitworks-step-desc">Explore a wide range of pesticides, fertilizers, and seeds from top brands.</p>
                </div>
                <div className="howitworks-step">
                  <div className="howitworks-icon">
                    {/* Payment Card Icon */}
                    <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><rect x="5" y="10" width="26" height="16" rx="3" stroke="#257341" strokeWidth="2" fill="#eaf7ea"/><rect x="8" y="18" width="6" height="2" rx="1" fill="#257341"/></svg>
                  </div>
                  <h3 className="howitworks-step-title">{t('place_your_order')}</h3>
                  <p className="howitworks-step-desc">Place your order with just a few clicks using our easy and secure checkout process.</p>
                </div>
                <div className="howitworks-step">
                  <div className="howitworks-icon">
                    {/* Delivery Truck Icon */}
                    <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><rect x="4" y="16" width="18" height="8" rx="2" stroke="#257341" strokeWidth="2" fill="#eaf7ea"/><rect x="22" y="20" width="8" height="4" rx="1" stroke="#257341" strokeWidth="2" fill="#eaf7ea"/><circle cx="10" cy="28" r="2" fill="#257341"/><circle cx="26" cy="28" r="2" fill="#257341"/></svg>
                  </div>
                  <h3 className="howitworks-step-title">{t('get_fast_delivery')}</h3>
                  <p className="howitworks-step-desc">Receive your products right at your farm with our fast and reliable hyperlocal delivery.</p>
                </div>
              </div>
            </section>
            {/* Body Section:  image below features */}
            <main className="landing-body">
              <div className="landing-row landing-row-center">
                {/* <img src={require('./assets/product-collage.jpg')} alt="Product Collage" className="landing-img-wide" /> */}
              </div>
              {showAuthPanel && (
                <div className="auth-modal-overlay">
                  <div className="auth-modal-panel">
                    <button
                      onClick={handleCloseAuthPanel}
                      className="auth-modal-close"
                      aria-label="Close"
                    >
                      &times;
                    </button>
                    <h2 className="auth-modal-title">
                      {authMode === 'login' ? 'Welcome Back' : 'Create your account'}
                    </h2>
                    <p className="auth-switcher">
                      {authMode === 'login' ? (
                        <>
                          Don’t have an Account?{' '}
                          <span className="auth-link" onClick={() => setAuthMode('signup')}>
                            Sign up now
                          </span>
                        </>
                      ) : (
                        <>
                          Already have an Account?{' '}
                          <span className="auth-link" onClick={() => setAuthMode('login')}>
                            Login now
                          </span>
                        </>
                      )}
                    </p>
                    {authMode === 'login' ? (
                      <LoginForm onLoginSuccess={handleLoginSuccess} />
                    ) : (
                      <RegistrationForm onRegisterSuccess={handleRegistrationSuccess} />
                    )}
                  </div>
                </div>
              )}
            </main>
            <Footer />
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;