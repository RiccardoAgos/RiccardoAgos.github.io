function Footer({ language }) {
  return (
    <footer className="footer">
      <div className="footer-contact-block">
        <p className="footer-contact-title">{language === 'it' ? 'Contattami' : 'Contact me'}</p>
      <nav className="footer-contact-links" aria-label={language === 'it' ? 'Contatti' : 'Contact links'}>
        <a className="footer-email-link" href="mailto:r.agos1998@gmail.com">r.agos1998@gmail.com</a>
        <a className="footer-linkedin" href="https://www.linkedin.com/in/riccardo-agostini-ago" target="_blank" rel="noreferrer" aria-label={language === 'it' ? 'Profilo LinkedIn di Riccardo Agostini' : 'Riccardo Agostini on LinkedIn'}>
          <img className="footer-linkedin-icon" src="/social/linkedin-in-white.png" alt="" width="28" height="28" />
          <span>LinkedIn</span>
        </a>
      </nav>
      </div>
      <p className="footer-copy">
        © 2026 Riccardo Agostini —{' '}
        {language === 'it' ? 'Realizzato con React & Vite' : 'Built with React & Vite'}
      </p>
    </footer>
  )
}

export default Footer
