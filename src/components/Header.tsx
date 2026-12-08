import { useEffect, useState } from 'react';

function getInitialTheme(): 'dark' | 'light' {
  const savedTheme = window.localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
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
          <a href="#projetos" onClick={() => setMenuOpen(false)}>
            Projetos
          </a>
          <a href="#tecnologias" onClick={() => setMenuOpen(false)}>
            Tecnologias
          </a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>
            Sobre
          </a>
          <a href="#experiencia" onClick={() => setMenuOpen(false)}>
            Experiência
          </a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>
            Contato
          </a>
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
  );
}
