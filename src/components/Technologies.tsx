import { technologies } from '../data/portfolio';

export function Technologies() {
  return (
    <section className="section alt" id="tecnologias">
      <div className="container">
        <div className="section-heading">
          <p className="section-tag">02 / Tecnologias</p>
          <h2>Meu stack atual</h2>
        </div>
        <div className="technology-grid">
          {technologies.map((group) => (
            <article className="technology-category" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tech-list">
                {group.items.map((tech) => (
                  <div className="tech-item" key={tech.name}>
                    <span className="tech-icon" aria-hidden="true">
                      {tech.icon}
                    </span>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
