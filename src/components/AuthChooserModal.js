
import React from 'react';
import './AuthChooserModal.css';

const AuthChooserModal = ({ onLogin, onRegister, onClose }) => (
  // AuthChooserModal background overlay
  <div className="auth-chooser-modal-bg">
    {/* AuthChooserModal main panel */}
    <div className="auth-chooser-modal">
      {/* Close button */}
      <button
        onClick={onClose}
        className="auth-chooser-close"
        aria-label="Close"
      >
        &times;
      </button>

      {/* Login Button */}
      <button
        className="auth-chooser-btn auth-chooser-btn-login"
        onClick={onLogin}
      >
        Login
      </button>

      {/* Register Button */}
      <button
        className="auth-chooser-btn auth-chooser-btn-register"
        onClick={onRegister}
      >
        Register
      </button>
    </div>
  </div>
);

export default AuthChooserModal;