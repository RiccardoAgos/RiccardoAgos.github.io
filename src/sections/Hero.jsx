const copy = {
  it: {
    intro: 'Ciao, sono',
    role: 'Software Engineer',
    description:
      'Trasformo esigenze concrete in soluzioni digitali, combinando sviluppo software, agenti AI e automazione per organizzare informazioni, semplificare attività e supportare decisioni.',
    projects: 'Progetti',
    resume: 'CV',
    contact: 'Contatti',
    languageLabel: 'Seleziona la lingua',
  },
  en: {
    intro: 'Hi, I’m',
    role: 'Software Engineer',
    description:
      'I turn practical needs into digital solutions, combining software development, AI agents and automation to organize information, simplify tasks and support decisions.',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact',
    languageLabel: 'Select language',
  },
}

function Hero({ language }) {
  const t = copy[language]

  return (
    <section className="hero-section">

      <div className="hero-card">
        <div className="hero-heading">
        <p className="hero-intro">{t.intro}</p>

        <h1>Riccardo Agostini</h1>

        <h2>{t.role}</h2>

        </div>
        <div className="hero-aside">
          <div className="hero-portrait">
            <img src="/profile/riccardo-agostini.png" alt={language === 'it' ? 'Ritratto di Riccardo Agostini' : 'Portrait of Riccardo Agostini'} width="224" height="224" fetchPriority="high" />
          </div>
          <p className="hero-description">{t.description}</p>
        </div>
      </div>


    </section>
  )
}

export default Hero
