import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer hide-mobile" id="footer">
      <div className="footer-content">
        <span className="footer-brand">WhatToWatch</span>
        <span className="footer-separator">·</span>
        <span className="footer-text">Your personal streaming assistant</span>
      </div>
      <div className="footer-copy">
        © {new Date().getFullYear()} WhatToWatch. Built for movie lovers.
      </div>
    </footer>
  );
}
