import React from 'react';

const Footer = () => (
  <footer style={{
    width: '100%',
    padding: '12px 8px',
    background: '#f6f6f6',
    borderTop: '1px solid #ececec',
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    fontSize: '14px',
    color: '#444',
  }}>
    <div style={{ minWidth: 160, marginBottom: 20 }}>
      <h4 style={{ marginBottom: 8, color: '#257341' }}>Contact Us</h4>
      <p>Email: contact@kisanvista.com</p>
      <p>Phone: +91-9000000000</p>
    </div>
    <div style={{ minWidth: 160, marginBottom: 20 }}>
      <h4 style={{ marginBottom: 8, color: '#257341' }}>About Us</h4>
      <p>Bringing smart solutions to every farmer.</p>
    </div>
    <div style={{ minWidth: 220, marginBottom: 20 }}>
      <h4 style={{ marginBottom: 8, color: '#257341' }}>Newsletter</h4>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Thanks for subscribing!");
        }}
      >
        <input
          type="email"
          placeholder="Your email"
          required
          style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #bbb',
            width: '140px',
            marginRight: '8px',
          }}
        />
        <button type="submit" style={{
          padding: '8px 12px',
          backgroundColor: '#257341',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}>
          Subscribe
        </button>
      </form>
    </div>
  </footer>
);

export default Footer;
