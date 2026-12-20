import { useEffect, useState, type ReactNode } from 'react'
import { education, experience, patents, profile, projects, skills, stats } from './data/resume'
import { DownloadIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from './icons'
import './App.css'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'patents', label: 'Patents' },
  { id: 'education', label: 'Education' },
]

const currentYear = new Date().getFullYear()

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id)

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current = sections[0].id
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= window.innerHeight * 0.3) current = id
      }
      setActive(atBottom ? sections[sections.length - 1].id : current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}

function Sidebar() {
  const active = useActiveSection()
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <header className="sidebar">
      <div className="sidebar-inner">
        <div className="intro">
          <div className="avatar" aria-hidden="true">
            {initials}
          </div>
          <h1>{profile.name}</h1>
          <p className="headline">{profile.title}</p>
          <p className="focus">{profile.focus.join(' · ')}</p>
          <p className="location">
            <MapPinIcon />
            {profile.location}
          </p>
        </div>

        <nav className="toc" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="contact">
          <a className="button" href={profile.resumePdf} download>
            <DownloadIcon />
            Download resume
          </a>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <MailIcon />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
                <PhoneIcon />
                {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  )
}

function Tags({ items, accent = false }: { items: string[]; accent?: boolean }) {
  return (
    <ul className={accent ? 'tags tags-accent' : 'tags'}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function App() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <Section id="about" title="About">
          <p className="summary">{profile.summary}</p>
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <h3 className="label">Research interests</h3>
          <Tags items={profile.interests} accent />
        </Section>

        <Section id="projects" title="Projects at Philips">
          <div className="projects">
            {projects.map((project) => (
              <article key={project.id} id={project.id} className="card project">
                <div className="project-head">
                  <div>
                    <h3>{project.title}</h3>
                    {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                  </div>
                  {project.impact && <span className="impact">{project.impact}</span>}
                </div>
                <Bullets items={project.highlights} />
                <Tags items={project.tags} />
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company} className="job">
                <h3>{job.company}</h3>
                <ul className="roles">
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <span>{role.title}</span>
                      <span className="period">{role.period}</span>
                    </li>
                  ))}
                </ul>
                {job.project && (
                  <p className="job-project">
                    <span className="label-inline">Project</span>
                    {job.project}
                  </p>
                )}
                {job.highlights && <Bullets items={job.highlights} />}
                {job.projects && (
                  <div className="job-project">
                    <span className="label-inline">Projects</span>
                    <ul className="project-links">
                      {job.projects.map((project) => (
                        <li key={project.id}>
                          <a href={`#${project.id}`}>{project.title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="card skill-group">
                <h3>{group}</h3>
                <Tags items={items} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="patents" title="Patents">
          <div className="grid">
            {patents.map((patent) => (
              <article key={patent.reference} className="card">
                <p className="eyebrow">Patent filed · {patent.reference}</p>
                <h3>{patent.title}</h3>
                <p className="muted">{patent.inventors}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid">
            {education.map((item) => (
              <article key={item.degree} className="card">
                <p className="eyebrow">{item.period}</p>
                <h3>{item.degree}</h3>
                <p className="muted">{item.school}</p>
              </article>
            ))}
          </div>
        </Section>

        <footer className="footer">
          <p>
            © {currentYear} {profile.name}
          </p>
          <p>Last updated {__BUILD_DATE__}</p>
        </footer>
      </main>
    </div>
  )
}

export default App
