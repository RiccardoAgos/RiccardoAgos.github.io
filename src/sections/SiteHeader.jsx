export default function SiteHeader({ language, setLanguage }) {
  return (
    <header className="site-header">
      <span className="site-brand">{language === 'it' ? 'Sito personale' : 'Personal website'}</span>
      <div className="language-switch" role="group" aria-label={language === 'it' ? 'Seleziona la lingua' : 'Select language'}>
        {['it', 'en'].map(code => (
          <button key={code} type="button" className={`language-chip${language === code ? ' active' : ''}`} aria-pressed={language === code} onClick={() => setLanguage(code)}>
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  )
}
