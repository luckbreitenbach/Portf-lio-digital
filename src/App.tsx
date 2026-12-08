import { useEffect, useState } from 'react';

const projects = [
  {
    title: 'Portfólio Digital',
    description:
      'Interface responsiva para apresentar projetos, tecnologias e trajetória profissional.',
    stack: ['React', 'TypeScript', 'CSS'],
    links: [
      { label: 'Ver repositório', href: 'https://github.com/luckbreitenbach/Portf-lio-digital' },
    ],
  },
  {
    title: 'Fluxo Direto',
    description:
      'Site institucional da Fluxo Direto, agência de marketing digital e soluções digitais.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      { label: 'Acessar site', href: 'https://fluxodireto.com.br' },
      { label: 'Ver repositório', href: 'https://github.com/luckbreitenbach/site-fluxo-direto' },
    ],
  },
  {
    title: 'Nota Certa',
    description:
      'Sistema de visualização de notas que padroniza diferentes formatos de avaliação.',
    stack: ['TypeScript', 'CSS'],
    links: [
      { label: 'Ver repositório', href: 'https://github.com/luckbreitenbach/Notacerta-FAD' },
    ],
  },
];

const technologies = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: 'Re' },
      { name: 'TypeScript', icon: 'TS' },
      { name: 'JavaScript', icon: 'JS' },
      { name: 'HTML', icon: '<>' },
      { name: 'CSS', icon: '#' },
    ],
  },
  {
    category: 'Backend e dados',
    items: [
      { name: 'Java', icon: 'Jv' },
      { name: 'Consumo de APIs', icon: 'API' },
      { name: 'Banco de dados', icon: 'BD' },
      { name: 'PostgreSQL', icon: 'PG' },
    ],
  },
  {
    category: 'Ferramentas',
    items: [
      { name: 'Git', icon: 'Gt' },
      { name: 'GitHub', icon: 'GH' },
    ],
  },
];

function getInitialTheme(): 'dark' | 'light' {
  const savedTheme = window.localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#inicio" aria-label="Ir para o início">
            <span>LB</span>
            <strong>Lucas Breitenbach</strong>
          </a>
          <nav
            id="navegacao-principal"
            className={menuOpen ? 'nav-links open' : 'nav-links'}
            aria-label="Navegação principal"
          >
            <a href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</a>
            <a href="#tecnologias" onClick={() => setMenuOpen(false)}>Tecnologias</a>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
            <a href="#experiencia" onClick={() => setMenuOpen(false)}>Experiência</a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="navegacao-principal"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            aria-label={`Ativar tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Disponível para oportunidades</p>
              <h1>Lucas de Medeiros Breitenbach</h1>
              <p className="role">Desenvolvedor em formação · ADS</p>
              <p className="hero-subtitle">
                Construo aplicações web claras, responsivas e bem estruturadas,
                transformando aprendizado em soluções úteis.
              </p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#projetos">Ver projetos</a>
                <a className="btn btn-secondary" href="#contato">Contato</a>
              </div>
            </div>

            <div className="hero-code" aria-label="Resumo técnico">
              <div className="code-window">
                <div className="code-bar">
                  <span /><span /><span />
                  <p>lucas.ts</p>
                </div>
                <pre><code><b>const</b> desenvolvedor = {'{'}{'\n'}
  nome: <em>'Lucas Breitenbach'</em>,{'\n'}
  foco: <em>'Desenvolvimento Web'</em>,{'\n'}
  aprendendo: [<em>'React'</em>, <em>'Java'</em>],{'\n'}
  objetivo: <em>'crescer e contribuir'</em>{'\n'}
{'}'};
</code></pre>
              </div>
            </div>
          </div>
        </section>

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
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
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
                        <span className="tech-icon" aria-hidden="true">{tech.icon}</span>
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="sobre">
          <div className="container about-grid">
            <div>
              <p className="section-tag">03 / Sobre</p>
              <h2>Sobre mim</h2>
            </div>
            <div className="about-copy">
              <p>
                Trabalho com <strong>JavaScript, TypeScript, React e Java</strong>,
                construindo interfaces modernas e fortalecendo minha base em desenvolvimento.
              </p>
              <p>
                Atualmente estudo <strong>Análise e Desenvolvimento de Sistemas</strong> e
                aprofundo conhecimentos em desenvolvimento web, arquitetura de software e boas práticas.
              </p>
              <p>
                Busco uma oportunidade para contribuir com projetos reais, evoluir em equipe e
                transformar requisitos em experiências simples e confiáveis.
              </p>
            </div>
          </div>
        </section>

        <section className="section alt" id="experiencia">
          <div className="container">
            <div className="section-heading">
              <p className="section-tag">04 / Experiência</p>
              <h2>Formação e evolução</h2>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-dot" />
                <div>
                  <p className="timeline-period">Em andamento</p>
                  <h3>Análise e Desenvolvimento de Sistemas</h3>
                  <p>Formação voltada ao desenvolvimento de software, fundamentos da computação e resolução de problemas.</p>
                </div>
              </article>
              <article className="timeline-item">
                <span className="timeline-dot" />
                <div>
                  <p className="timeline-period">Constante</p>
                  <h3>Desenvolvimento de projetos</h3>
                  <p>Prática contínua com aplicações web, interfaces responsivas e integrações entre frontend e backend.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section contact" id="contato">
          <div className="container contact-box">
            <div>
              <p className="section-tag">05 / Contato</p>
              <h2>Vamos conversar?</h2>
              <p>Disponível para oportunidades, projetos e troca de experiências.</p>
            </div>
            <div className="contact-links">
              <a href="mailto:vendascomp55@gmail.com">
                <span>E-mail</span>
                <strong>vendascomp55@gmail.com</strong>
              </a>
              <a href="https://github.com/luckbreitenbach" target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <strong>github.com/luckbreitenbach</strong>
              </a>
              <a href="https://www.linkedin.com/in/lucasbreitenbach/" target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <strong>linkedin.com/in/lucasbreitenbach</strong>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Lucas de Medeiros Breitenbach</p>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
