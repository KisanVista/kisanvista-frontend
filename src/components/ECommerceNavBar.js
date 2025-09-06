import React from 'react';
import {t} from '../i18n';
import './ECommerceNavBar.css';

const ECommerceNavBar = ({ activeTab, onTabChange }) => {
    return (
        <div className="ecommerce-navbar">
            <div className={`nav-tab ${activeTab === 'Fertilizers' ? 'active' : ''}`}
                    onClick={() => onTabChange('Fertilizers')}>
                        {t('Fertilizers')}
            </div>
            <div className={`nav-tab ${activeTab === 'Pesticides' ? 'active' : ''}`}
                    onClick={() => onTabChange('Pesticides')}>
                        {t('Pesticides')}
            </div>
            <div className={`nav-tab ${activeTab === 'Others' ? 'active' : ''}`}
                    onClick={() => onTabChange('Others')}>
                        {t('Others')}
            </div>
        </div>
    );
};

export default ECommerceNavBar;