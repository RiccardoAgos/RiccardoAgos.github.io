const copy = {
  it: {
    intro: 'Ciao, sono',
    role: 'Software Engineer',
    description:
      'Trasformo esigenze concrete in soluzioni digitali, combinando sviluppo software, agenti AI e automazione per organizzare informazioni, semplificare attività e supportare decisioni.',
    projects: 'Progetti',
    resume: 'CV',
    contact: 'Contattami',
    languageLabel: 'Seleziona la lingua',
  },
  en: {
    intro: 'Hi, I’m',
    role: 'Software Engineer',
    description:
      'I turn practical needs into digital solutions, combining software development, AI agents and automation to organize information, simplify tasks and support decisions.',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact me',
    languageLabel: 'Select language',
  },
}

function Hero({ activeSection, setActiveSection, language, setLanguage }) {
  const t = copy[language]

  return (
    <section className="hero-section">
      <header className="site-header">
        <span className="site-brand">Personal website<span>.</span></span>
        <div className="language-switch" role="group" aria-label={t.languageLabel}>
          <button
            className={language === 'it' ? 'language-chip active' : 'language-chip'}
            type="button"
            aria-pressed={language === 'it'}
            onClick={() => setLanguage('it')}
          >
            IT
          </button>
          <button
            className={language === 'en' ? 'language-chip active' : 'language-chip'}
            type="button"
            aria-pressed={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>

      </header>
      <div className="hero-card">
        <div className="hero-heading">
        <p className="hero-intro">{t.intro}</p>

        <h1>Riccardo Agostini</h1>

        <h2>{t.role}</h2>

        </div>
        <div className="hero-aside">
          <div className="hero-portrait">
            <img src="/profile/riccardo-agostini.png" alt={language === 'it' ? 'Ritratto di Riccardo Agostini' : 'Portrait of Riccardo Agostini'} width="168" height="168" fetchPriority="high" />
          </div>
          <p className="hero-description">{t.description}</p>
        </div>
      </div>

      <div className="tabs-row">
        <button
          aria-pressed={activeSection === 'projects'}
          className={activeSection === 'projects' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveSection('projects')}
        >
          {t.projects}
        </button>

        <button
          aria-pressed={activeSection === 'resume'}
          className={activeSection === 'resume' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveSection('resume')}
        >
          {t.resume}
        </button>

        <button
          aria-pressed={activeSection === 'contact'}
          className={activeSection === 'contact' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveSection('contact')}
        >
          {t.contact}
        </button>
      </div>
    </section>
  )
}

export default Hero
