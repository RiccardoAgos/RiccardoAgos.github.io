import CV from './CV'
import ProjectExplorer from './ProjectExplorer'

function ContentSection({ activeSection, language }) {
  return (
    <section className="content-card">

        {activeSection === 'resume' && <CV language={language} />}
        {activeSection === 'projects' && <ProjectExplorer language={language} />}

    </section>
  )
}

export default ContentSection
