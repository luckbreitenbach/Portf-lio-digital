export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Disponível para oportunidades
          </p>
          <h1>Lucas de Medeiros Breitenbach</h1>
          <p className="role">Desenvolvedor em formação · ADS</p>
          <p className="hero-subtitle">
            Construo aplicações web claras, responsivas e bem estruturadas, transformando
            aprendizado em soluções úteis.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#projetos">
              Ver projetos
            </a>
            <a className="btn btn-secondary" href="#contato">
              Contato
            </a>
          </div>
        </div>

        <div className="hero-code" aria-label="Resumo técnico">
          <div className="code-window">
            <div className="code-bar">
              <span />
              <span />
              <span />
              <p>lucas.ts</p>
            </div>
            <pre>
              <code>
                <b>const</b> desenvolvedor = {'{'}
                {'\n'}
                nome: <em>'Lucas Breitenbach'</em>,{'\n'}
                foco: <em>'Desenvolvimento Web'</em>,{'\n'}
                aprendendo: [<em>'React'</em>, <em>'Java'</em>],{'\n'}
                objetivo: <em>'crescer e contribuir'</em>
                {'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
