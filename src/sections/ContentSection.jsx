import CV from './CV'
import ProjectExplorer from './ProjectExplorer'
import Contact from './Contact'

function ContentSection({ activeSection, language }) {
  return (
    <section className="content-card">

        {activeSection === 'resume' && <CV language={language} />}
        {activeSection === 'projects' && <ProjectExplorer language={language} />}
        {activeSection === 'contact' && <Contact language={language} />}

    </section>
  )
}

export default ContentSection
