import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, BriefcaseBusiness, Network, ShieldCheck, ChevronDown } from 'lucide-react'

const icons = {
  briefcase: BriefcaseBusiness,
  shield: ShieldCheck,
  network: Network,
}

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = icons[project.icon] || ShieldCheck

  return (
    <motion.article
      layout
      className={`project-card ${project.featured ? 'project-featured' : ''}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="project-topline">
        <span className="project-number">{project.number} / {project.category}</span>
        <span className="project-arrow"><ArrowUpRight size={19} /></span>
      </div>
      <div className="project-icon"><Icon size={25} strokeWidth={1.6} /></div>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="tag-list">
        {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      <button className="details-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        {expanded ? 'Close details' : 'Explore project'}
        <ChevronDown size={15} className={expanded ? 'rotate-icon' : ''} />
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="project-details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p>{project.details}</p>
            <span className="project-status">{project.status}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
