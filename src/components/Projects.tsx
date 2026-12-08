import { projects } from '../data/portfolio';

export function Projects() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className="section-heading">
          <p className="section-tag">01 / Projetos</p>
          <h2>Projetos em destaque</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-number">0{index + 1}</div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    className="btn btn-secondary"
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
