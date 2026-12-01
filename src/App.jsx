import { useEffect, useRef, useState } from 'react'
import Hero from './sections/Hero'
import SiteHeader from './sections/SiteHeader'
import ContentSection from './sections/ContentSection'
import Footer from './sections/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('projects')
  const sectionSwitch = useRef(null)

  function selectSection(section) {
    setActiveSection(section)
    sectionSwitch.current?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('portfolio-language')

    if (savedLanguage === 'it' || savedLanguage === 'en') {
      return savedLanguage
    }

    return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'it'
  })

  useEffect(() => {
    const descriptions = {
      it: 'Portfolio di Riccardo Agostini, Software Engineer con focus su agenti AI, interfacce conversazionali e automazione.',
      en: 'Portfolio of Riccardo Agostini, a Software Engineer focused on AI agents, conversational interfaces and automation.',
    }

    document.documentElement.lang = language
    document.title = 'Riccardo Agostini | Software Engineer'
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', descriptions[language])
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  return (
    <main className="page-shell">
      <div className="page-container">
        <SiteHeader language={language} setLanguage={setLanguage} />
        <Hero language={language} />
        <nav className="section-navigation" ref={sectionSwitch} aria-label={language === 'it' ? 'Sezioni del portfolio' : 'Portfolio sections'}>
          <div className="section-switch">
            <button type="button" aria-pressed={activeSection === 'projects'} onClick={() => selectSection('projects')}>
              {language === 'it' ? 'Progetti' : 'Projects'}
            </button>
            <button type="button" aria-pressed={activeSection === 'resume'} onClick={() => selectSection('resume')}>
              {language === 'it' ? 'Percorso professionale' : 'Professional background'}
            </button>
          </div>
        </nav>
        <div id="section-content" className="screen-content">
          <ContentSection activeSection={activeSection} language={language} />
        </div>
        <Footer language={language} />
      </div>
    </main>
  )
}

export default App
