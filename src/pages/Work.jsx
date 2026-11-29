import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projects, profile } from '../data'

const categories = [
  { id: 'fullstack', number: '01', title: 'Full-Stack Development', eyebrow: 'Build & create' },
  { id: 'security', number: '02', title: 'Security Labs', eyebrow: 'Test & secure' },
  { id: 'network', number: '03', title: 'Network Labs', eyebrow: 'Discover & analyze' },
]

export default function Work() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <section className="work-section work-page">
          <div className="container">
            <SectionHeading
              number="02"
              eyebrow="Projects & practice"
              title="All My Work"
              description="Academic projects and hands-on cybersecurity learning. Open any project to read more."
            />
            <nav className="work-category-nav" aria-label="Work categories">
              {categories.map(category => (
                <a key={category.id} href={`#work-${category.id}`}>{category.title}</a>
              ))}
            </nav>
            {categories.map(category => {
              const categoryProjects = projects.filter(project => project.workCategory === category.id)
              if (!categoryProjects.length) return null

              return (
                <section className="work-category" id={`work-${category.id}`} key={category.id} aria-labelledby={`category-${category.id}`}>
                  <div className="work-category-heading">
                    <div className="eyebrow"><span className="eyebrow-line" />{category.number} / {category.eyebrow}</div>
                    <h2 id={`category-${category.id}`}>{category.title}</h2>
                  </div>
                  <div className="project-grid">
                    {categoryProjects.map((project, index) => (
                      <ProjectCard key={project.number} project={project} index={index} />
                    ))}
                  </div>
                </section>
              )
            })}
            <Link className="button button-secondary work-home-link" to="/#home">
              <ArrowLeft size={15} /> Back to homepage
            </Link>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <Link to="/#home" className="brand">{profile.initial}<span>.</span></Link>
          <span>© {new Date().getFullYear()} {profile.name}. Built with curiosity.</span>
          <Link to="/#home" className="back-top">Back to home ↑</Link>
        </div>
      </footer>
    </div>
  )
}
