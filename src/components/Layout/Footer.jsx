import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {currentYear} ระบบเก็บข้อมูลส่วนบุคคล
        </p>
        <p className="footer-version">
          Version 1.0.0
        </p>
      </div>
    </footer>
  );
};

export default Footer;