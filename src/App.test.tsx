import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import { projects, technologies } from './data/portfolio';

describe('App', () => {
  it('renderiza nome, projetos e contato', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Lucas de Medeiros Breitenbach/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Projetos em destaque/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/luckbreitenbach',
    );
  });

  it('mantém dados de projetos e tecnologias preenchidos', () => {
    expect(projects.length).toBeGreaterThan(0);
    expect(projects.every((project) => project.links.length > 0)).toBe(true);
    expect(technologies.every((group) => group.items.length > 0)).toBe(true);
  });
});
