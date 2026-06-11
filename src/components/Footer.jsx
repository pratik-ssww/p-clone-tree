import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          Plant<span>AI</span>
        </div>
        <p className="footer-text text-muted">
          Bringing nature into your space with premium plants and pots.
        </p>
        <div className="footer-bottom">
          <p className="text-muted">&copy; 2026 PlantAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
