const SKILLS = [
  { cat: 'Backend', name: 'PHP with Laravel', sub: 'Modular MVC and API Development' },
  { cat: 'Backend', name: 'CodeIgniter', sub: 'Fast and structured web applications' },
  { cat: 'Database', name: 'MySQL and MariaDB', sub: 'Schema design and query optimization' },
  { cat: 'Frontend', name: 'HTML, CSS, JavaScript', sub: 'Responsive and maintainable interface' },
  { cat: 'Frontend', name: 'Tailwind and Bootstrap', sub: 'Utility and component based styling' },
  { cat: 'Integration', name: 'RESTful API', sub: 'Data exchange and system integration' },
  { cat: 'Tools', name: 'Git and GitHub', sub: 'Version control and collaborative workflow' },
  { cat: 'Workflow', name: 'Clean Code and SDLC', sub: 'Scalable and maintainable development process' },
]

function Skills() {
  return (
    <section id="skills" className="section-wrap content-section">
      <p className="section-kicker">Spesialisasi</p>
      <h3 className="section-title">Tech Stack Inti</h3>
      <p className="section-intro">
        Saya berfokus pada pengembangan aplikasi berbasis web dengan fondasi
        backend yang kuat, pengelolaan database yang rapi, dan antarmuka yang
        responsif.
      </p>
      <div className="skills-grid">
        {SKILLS.map(s => (
          <article key={s.name} className="skill-card">
            <p>{s.cat}</p>
            <h4>{s.name}</h4>
            <span>{s.sub}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills