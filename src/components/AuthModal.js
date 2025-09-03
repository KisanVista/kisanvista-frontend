import React from 'react';
import LoginForm from './LoginForm'; // Ensure this import is correct

// AuthModal now primarily serves as a container for the LoginForm
// It no longer manages tabs or opens the full registration form directly.
const AuthModal = ({ onClose }) => { // Removed selectedTab, setSelectedTab, onFullRegisterOpen props
  return (
    <div style={{
      position: 'fixed', top:0, left:0, right:0, bottom:0,
      backgroundColor: 'rgba(0,0,0,0.3)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        background: 'white',
        width: 360,
        padding: 20,
        borderRadius: 8,
        boxShadow: '0 2px 15px rgba(0,0,0,0.25)',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 10,
            right: 15,
            border: 'none',
            background: 'transparent',
            fontSize: 20,
            cursor: 'pointer'
          }}
          aria-label="Close Modal"
        >
          ×
        </button>

        {/* AuthModal now directly renders the LoginForm */}
        <LoginForm onClose={onClose} /> {/* Pass onClose to LoginForm if it needs to close the modal itself */}

      </div>
    </div>
  );
};

export default AuthModal;