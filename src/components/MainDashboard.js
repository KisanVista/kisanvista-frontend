import React, { useState } from 'react';
import MainNavBar from './MainNavBar';
import AIChatbot from './AIChatbot';

const MainDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('ecommerce');

  // Set sessionStorage for App.js to detect active tab and dispatch event
  React.useEffect(() => {
    sessionStorage.setItem('activeTab', activeTab);
    window.dispatchEvent(new Event('activeTabChanged'));
  }, [activeTab]);

  // If AI Chatbot tab is active, show only the chatbot full screen below nav bar
  if (activeTab === 'chatbot') {
    return (
      <>
        <MainNavBar onTabChange={setActiveTab} onLogout={onLogout} />
        <div style={{ height: 'calc(100vh - 52px)', width: '100vw', overflow: 'hidden', background: '#f7f7f8' }}>
          <AIChatbot />
        </div>
      </>
    );
  }

  // Default dashboard content for other tabs
  return (
    <>
      <MainNavBar onTabChange={setActiveTab} onLogout={onLogout} />
      <div style={{
        padding: '36px',
        minHeight: '60vh',
        color: '#257341',
        fontWeight: 500,
        fontSize: '1.3em',
        textAlign: 'center'
      }}>
        {/* MainDashboard background */}
        <div className="main-dashboard-bg">
          <h1 className="main-dashboard-title">👋 Welcome, {user?.name || user?.mobile}!</h1>
          <p>This is your main page. Here we’ll add your app’s features!</p>
        </div>
      </div>
    </>
  );
};

export default MainDashboard;
