import React, { useState } from 'react';
import MainNavBar from './MainNavBar';
import AIChatbot from './AIChatbot';
import ECommerceNavBar from './ECommerceNavBar';
import ProductList from './ProductList'; 

const MainDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('ecommerce'); // Default to 'ecommerce'
  
  // New state to manage the active sub-tab for e-commerce
  const [activeECommerceTab, setActiveECommerceTab] = useState('Fertilizers');

  // Set sessionStorage for App.js to detect active tab and dispatch event
  React.useEffect(() => {
    sessionStorage.setItem('activeTab', activeTab);
    window.dispatchEvent(new Event('activeTabChanged'));
  }, [activeTab]);

  const handleECommerceTabClick = (tabName) => {
    setActiveECommerceTab(tabName);
    console.log(`E-commerce sub-tab changed to: ${tabName}`);
    // In the next step, we'll use this state to filter products
  };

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

  // Conditional content for different tabs
  return (
    <>
      <MainNavBar onTabChange={setActiveTab} onLogout={onLogout} />
      {/* Conditionally render the ECommerceNavBar below the main navbar */}
      {activeTab === 'ecommerce' && (
        <ECommerceNavBar activeTab={activeECommerceTab} onTabClick={handleECommerceTabClick} />
      )}
      <div style={{
        padding: '36px',
        minHeight: '60vh',
        color: '#257341',
        fontWeight: 500,
        fontSize: '1.3em',
        textAlign: 'center'
      }}>
        {/* Render content based on the active main tab */}
        {activeTab === 'ecommerce' ? (
          // E-commerce section content
          <div className="ecommerce-content">
            {/* <h1 className="main-dashboard-title">👋 Welcome to the E-commerce Marketplace!</h1> */}
            {/* Render the ProductList component with the active category */}
            <ProductList category={activeECommerceTab} />
          </div>

        ) : (
          // Default dashboard content for other tabs
          <div className="main-dashboard-bg">
            <h1 className="main-dashboard-title">👋 Welcome, {user?.name || user?.mobile}!</h1>
            <p>This is your main page. Here we’ll add your app’s features!</p>
          </div>
        )}
      </div>
    </>
  );
};

export default MainDashboard;