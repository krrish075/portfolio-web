import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, AtSign, Check, Code2,
  Github, Linkedin, Network, ShieldCheck, Terminal, Copy, Sparkles,
} from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ProjectCard from './components/ProjectCard'
import { profile, projects, skillGroups } from './data'

function Orb() {
  return (
    <div className="orb-stage" aria-label="Abstract blue security-inspired 3D visual">
      <div className="orb-halo" />
      <div className="orb">
        <div className="orb-shine" />
      </div>
      <div className="float-label float-label-top"><Sparkles size={14} /> Secure by design</div>
      <div className="float-label float-label-bottom"><Terminal size={14} /> Think. Test. Learn.</div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
    </div>
  )
}

function App() {
  const [activeSkill, setActiveSkill] = useState('security')
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 25, restDelta: 0.001 })
  const selectedSkills = skillGroups.find(group => group.id === activeSkill) || skillGroups[0]

  useEffect(() => {
    const ids = ['home', 'about', 'work', 'skills', 'contact']
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      }),
      { rootMargin: '-25% 0px -65% 0px' },
    )
    ids.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const isPlaceholder = value => !value || value.includes('YOUR_')

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navbar />
      <main>
        <section id="home" className="hero section-anchor">
          <div className="container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="eyebrow"><span className="status-dot" /> {profile.role.toUpperCase()} <span className="eyebrow-separator">·</span> {profile.focus.toUpperCase()}</div>
              <div className="hero-grid">
                <div className="hero-copy">
                  <h1>Curiosity meets<br /><span className="gradient-text">cybersecurity.</span></h1>
                  <p className="hero-description">
                    Hey, I'm <strong>{profile.name}</strong>. A Computer Engineering student exploring cybersecurity,
                    ethical hacking and the art of building safer digital experiences.
                  </p>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a>
                    <a className="button button-secondary" href="#contact">Let's connect <ArrowRight size={15} /></a>
                  </div>
                  <div className="hero-note"><span className="note-line" /> Learning by building, testing and improving.</div>
                </div>
                <Orb />
              </div>
              <div className="focus-strip">
                <span className="focus-label">CURRENTLY EXPLORING</span>
                <div className="focus-tags">
                  {['Linux', 'Networking', 'Web security', 'Ethical hacking'].map(item => <span key={item}>{item}</span>)}
                </div>
                <a href="#about" className="scroll-cue">Scroll to explore <ArrowDown size={14} /></a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="about-section section-anchor">
          <div className="container">
            <motion.div className="about-layout" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
              <div>
                <SectionHeading number="01" eyebrow="The person behind the terminal" title={<>Not just learning technology.<br /><span className="gradient-text">Understanding it.</span></>} />
                <p className="body-copy">I'm a third-year Computer Engineering student interested in how digital systems work, how they fail, and how they can be made more secure. My journey is driven by practical experimentation, continuous learning and curiosity.</p>
                <p className="body-copy body-copy-muted">From Linux fundamentals and network reconnaissance to exploring web vulnerabilities in authorized labs, I enjoy learning by doing.</p>
              </div>
              <div className="approach-card">
                <div className="card-kicker">MY APPROACH</div>
                {[
                  ['01', 'Understand', 'Learn the technology and its foundations.'],
                  ['02', 'Experiment', 'Practice in controlled, authorized environments.'],
                  ['03', 'Improve', 'Document findings and keep getting better.'],
                ].map(([n, title, desc]) => (
                  <div className="approach-step" key={n}>
                    <span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="work" className="work-section section-anchor">
          <div className="container">
            <SectionHeading number="02" eyebrow="Selected work" title="Things I've explored." description="Academic projects and hands-on cybersecurity learning. Select a project to discover more." />
            <div className="project-grid">
              {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
            </div>
            <p className="work-footnote">A selection of academic work and practice labs. More projects will be added as I build and document them.</p>
          </div>
        </section>

        <section id="skills" className="skills-section section-anchor">
          <div className="container">
            <SectionHeading number="03" eyebrow="Technical toolkit" title="My learning stack." description="Explore the categories to see the tools and technologies I'm learning and using." />
            <div className="skills-layout">
              <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                {skillGroups.map(group => (
                  <button key={group.id} className={`skill-tab ${activeSkill === group.id ? 'selected' : ''}`} onClick={() => setActiveSkill(group.id)} role="tab" aria-selected={activeSkill === group.id}>
                    {group.label}<ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
              <motion.div className="skill-panel" key={activeSkill} initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <div className="card-kicker">CURRENT FOCUS</div>
                <h3>{selectedSkills.heading}</h3>
                <div className="skill-pills">{selectedSkills.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                <p>{selectedSkills.note}</p>
              </motion.div>
            </div>
            <div className="skills-callout"><ShieldCheck size={20} /><span>Security skills are developed through legal, authorized labs and controlled practice environments.</span></div>
          </div>
        </section>

        <section className="workspace-section">
          <div className="container workspace-layout">
            <div>
              <div className="eyebrow">04 / LEARNING IN ACTION</div>
              <h2>Inside my<br /><span className="gradient-text">workspace.</span></h2>
              <p className="body-copy">A small glimpse into the tools and mindset behind my learning journey.</p>
            </div>
            <div className="terminal-window">
              <div className="terminal-top"><span /><span /><span /><small>krrish@kali: ~/learning</small></div>
              <div className="terminal-content">
                <p className="terminal-muted">┌──(krrish㉿kali)-[~/learning]</p>
                <p>└─$ <b>whoami</b></p><p className="terminal-output">Computer Engineering Student</p>
                <p>└─$ <b>cat interests.txt</b></p>
                <p className="terminal-purple">Cybersecurity<br />Ethical Hacking<br />Web Application Security</p>
                <p>└─$ <b>echo $MINDSET</b></p>
                <p className="terminal-output">Always learning. Always exploring.<i className="terminal-cursor" /></p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-anchor">
          <div className="container">
            <motion.div className="contact-card" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="contact-decoration"><AtSign size={100} strokeWidth={0.5} /></div>
              <div className="eyebrow contact-eyebrow">05 / LET'S CONNECT</div>
              <h2>Good things start<br />with a conversation.</h2>
              <p>Interested in cybersecurity, technical collaboration or internship opportunities? I'd love to connect.</p>
              <div className="contact-actions">
                <button className="button contact-button" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Email copied' : 'Copy email address'}</button>
                {!isPlaceholder(profile.github) && <a className="button contact-social" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>}
                {!isPlaceholder(profile.linkedin) && <a className="button contact-social" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>}
              </div>
              {(isPlaceholder(profile.github) || isPlaceholder(profile.linkedin)) && <small className="contact-hint">Add your GitHub and LinkedIn links in src/data.js to show those buttons.</small>}
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand">{profile.initial}<span>.</span></a>
          <span>© {new Date().getFullYear()} {profile.name}. Built with curiosity.</span>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
