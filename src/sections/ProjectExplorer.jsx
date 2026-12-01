import { useState } from 'react'
import Projects from './Projects'
import BotCaseStudy from './BotCaseStudy'

export default function ProjectExplorer({ language }) {
  const [selected, setSelected] = useState('expensemate')
  return (
    <>
      <nav className="project-selector" aria-label={language === 'it' ? 'Seleziona un progetto' : 'Select a project'}>
        {['expensemate', 'events', 'scheduler'].map((id) => (
          <button key={id} data-project={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
            {id === 'expensemate' ? 'ExpenseMate' : id === 'events' ? 'Event Assistant' : 'Scheduler'}
          </button>
        ))}
      </nav>
      {selected === 'expensemate' ? <Projects language={language} /> : (
        <BotCaseStudy projectId={selected} language={language} />
      )}
    </>
  )
}
