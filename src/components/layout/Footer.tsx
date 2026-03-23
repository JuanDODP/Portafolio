import React from 'react'
import { NavLink } from 'react-router'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const Footer: React.FC = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer__inner">
      <NavLink to="/" className="footer__logo" aria-label="Aethera Studio — inicio">
        Aethera
      </NavLink>

      <p className="footer__copy">
        © {CURRENT_YEAR} Aethera Studio. Crafted with intention.
      </p>

      <span className="footer__mark" aria-hidden="true">◆</span>
    </div>
  </footer>
)

export default Footer
