import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../context/LanguageContext';
import { SoulOverlayProvider, useSoulOverlay } from '../context/SoulOverlayContext';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { SoulButton } from '../components/SoulButton';
import { SoulOverlay } from '../components/SoulOverlay';
import { Home } from '../pages/Home';
import { getSoulResponse } from '../data/soul-knowledge';
import { EXAMPLES_EN, EXAMPLES_ES } from '../hooks/useSoulPlaceholder';

const Page = () => {
  const { isOpen, openOverlay, closeOverlay } = useSoulOverlay();
  return (
    <>
      <button onClick={() => openOverlay('¿Ha liderado equipos?')}>open</button>
      <button onClick={() => openOverlay()}>reopen</button>
      {isOpen && <SoulOverlay onClose={closeOverlay} />}
    </>
  );
};
const show = () =>
  render(<StrictMode><MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><Page /></SoulOverlayProvider></LanguageProvider></MemoryRouter></StrictMode>);
const answerWith = (text: string) =>
  vi.fn().mockImplementation(async () => new Response(text, { headers: { 'Content-Type': 'text/plain' } }));

beforeEach(() => { sessionStorage.clear(); localStorage.removeItem('soul-timeout'); Element.prototype.scrollIntoView = vi.fn(); Element.prototype.scrollTo = vi.fn(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Soul drawer', () => {
  it('asks once, shows lists and site links, and keeps the conversation after closing and reloading', async () => {
    const fetch = answerWith('Mira:\n\n* **Magma**: suyo\n* Planibú\n\nEn [Proyectos](/es/projects/). [mal](javascript:alert(1))');
    vi.stubGlobal('fetch', fetch);
    const page = show();
    fireEvent.click(screen.getByText('open'));
    await screen.findByText('Proyectos');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(Element.prototype.scrollTo).toHaveBeenCalled();
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled(); // it would drag the whole panel up
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Magma: suyo', 'Planibú']);
    expect(screen.getByText('Proyectos').getAttribute('href')).toBe('/es/projects/');
    expect(document.querySelector('[href^="javascript"]')).toBeNull();

    fireEvent.click(screen.getByLabelText('Cerrar'));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    page.unmount();
    show();
    fireEvent.click(screen.getByText('reopen'));
    expect(screen.getByText('¿Ha liderado equipos?')).toBeTruthy();
  });

  it('sends the previous turns with a follow-up', async () => {
    const fetch = answerWith('Estuvo en DisplayNote.');
    vi.stubGlobal('fetch', fetch);
    show();
    fireEvent.click(screen.getByText('open'));
    await screen.findByText('Estuvo en DisplayNote.');
    fireEvent.change(screen.getByLabelText('Pregunta a Soul'), { target: { value: '¿y cuánto tiempo?' } });
    fireEvent.click(screen.getByLabelText('Enviar'));
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(JSON.parse(fetch.mock.calls[1][1].body).messages.map((m: { content: string }) => m.content))
      .toEqual(['¿Ha liderado equipos?', 'Estuvo en DisplayNote.', '¿y cuánto tiempo?']);
  });

  it('adds email, LinkedIn and CV under an answer about hiring him', async () => {
    vi.stubGlobal('fetch', answerWith('No consta.'));
    show();
    fireEvent.click(screen.getByText('open'));
    await screen.findByText('No consta.');
    expect(screen.queryByText('Escribirle un email')).toBeNull();
    fireEvent.change(screen.getByLabelText('Pregunta a Soul'), { target: { value: '¿Cuánto cobra?' } });
    fireEvent.click(screen.getByLabelText('Enviar'));
    expect((await screen.findByText('Escribirle un email')).getAttribute('href')).toMatch(/^mailto:/);
    expect(screen.getByText('Ver su CV').getAttribute('href')).toBe('/cv-alex-salmeron.pdf');
  });

  it('says it is in basic mode when the backend is down, and can start over', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    show();
    fireEvent.click(screen.getByText('open'));
    await screen.findByText(/modo básico/);
    fireEvent.click(screen.getByLabelText('Empezar otra conversación'));
    expect(screen.queryByText('¿Ha liderado equipos?')).toBeNull();
    expect(sessionStorage.getItem('soul-conversation')).toBe('[]');
  });

  it('leaves for ten minutes at the fourth question with swear words, also after reloading', async () => {
    const fetch = answerWith('Anotado.');
    vi.stubGlobal('fetch', fetch);
    const page = show();
    fireEvent.click(screen.getByText('reopen'));
    const input = () => screen.getByLabelText<HTMLInputElement>('Pregunta a Soul');
    const say = (text: string) => {
      fireEvent.change(input(), { target: { value: text } });
      fireEvent.click(screen.getByLabelText('Enviar'));
    };
    const questions = ['¿qué coño es Magma?', '¿Dónde vive?', 'menuda mierda de sitio', 'joder con la web'];
    for (const [i, q] of questions.entries()) {
      say(q);
      await waitFor(() => expect(screen.getAllByText('Anotado.')).toHaveLength(i + 1));
      await waitFor(() => expect(screen.getByRole('log').getAttribute('aria-busy')).toBe('false'));
    }
    expect(input().disabled).toBe(false);
    say('me cago en la puta');
    expect(await screen.findByText(/para reflexionar/)).toBeTruthy();
    expect(fetch).toHaveBeenCalledTimes(4);
    expect(input().disabled).toBe(true);
    expect(input().placeholder).toMatch(/Soul vuelve a las/);
    page.unmount();

    const now = Date.now();
    const again = show();
    fireEvent.click(screen.getByText('reopen'));
    expect(input().disabled).toBe(true);
    again.unmount();

    const clock = vi.spyOn(Date, 'now').mockReturnValue(now + 10 * 60_000 + 1000);
    show();
    fireEvent.click(screen.getByText('reopen'));
    expect(input().disabled).toBe(false);
    clock.mockRestore();
  });

  it('answers the suggestions without using the model', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    show();
    fireEvent.click(screen.getByText('reopen'));
    for (const name of [/Sobre Álex/, /Último puesto/, /Habilidades/, /Ubicación/, /Bronx/, /Redes/]) {
      fireEvent.click(screen.getByRole('button', { name }));
      await waitFor(() => expect(screen.getAllByText('Soul').length).toBeGreaterThan(0));
    }
    expect(fetch).not.toHaveBeenCalled();
    expect(document.body.textContent).not.toContain('no lo tengo documentado');
  });
});

describe('Ways in to Soul', () => {
  it('opens from the introduction and from the corner button, which offers to go back to a conversation', async () => {
    sessionStorage.setItem('soul-conversation', JSON.stringify([{ id: '1', role: 'user', content: 'Hola' }]));
    render(<MemoryRouter initialEntries={['/es/projects']}><LanguageProvider><SoulOverlayProvider><Hero /><SoulButton /><Page /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
    for (const name of [/Pregúntale a Soul/, 'Seguir con Soul']) {
      const opener = screen.getByRole('button', { name });
      opener.focus();
      fireEvent.click(opener);
      expect(screen.getByRole('dialog', { name: 'Soul' })).toBeTruthy();
      await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Pregunta a Soul' })));
      fireEvent.click(screen.getByLabelText('Cerrar'));
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      await waitFor(() => expect(document.activeElement).toBe(opener));
    }
  });

  it('names the header icons with one Magma tooltip, which goes away when the menu opens', async () => {
    render(<MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><Header /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
    expect(screen.queryByRole('button', { name: 'Pregunta a Soul' })).toBeNull();
    const button = screen.getByRole('button', { name: 'Idioma y tema' });
    fireEvent.pointerEnter(button, { pointerType: 'mouse' });
    await waitFor(() => expect(screen.getByRole('tooltip').textContent).toBe('Idioma y tema'));
    const mail = screen.getByRole('link', { name: 'Envíame un email' });
    fireEvent.pointerEnter(mail, { pointerType: 'mouse' });
    await waitFor(() => expect(screen.getByRole('tooltip').textContent).toBe('Envíame un email'));
    fireEvent.click(button);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('moves the Magma underline to the current section, home included', async () => {
    render(<MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><Header /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
    const nav = screen.getByRole('navigation', { name: 'Principal' });
    const line = () => nav.querySelector('path')!.getAttribute('d');
    const current = () => nav.querySelector('[aria-current]')?.textContent;
    expect(current()).toBe('Inicio');
    expect(line()).toMatch(/^M /);
    fireEvent.click(screen.getByRole('link', { name: 'Proyectos' }));
    expect(current()).toBe('Proyectos');
    await waitFor(() => expect(line()).toMatch(/^M /));
    fireEvent.click(screen.getByRole('link', { name: /Álex Salmerón/ }));
    expect(current()).toBe('Inicio');
  });

  it('waits for the scroll on the home, and is always there on other pages', () => {
    const corner = (path: string) =>
      render(<MemoryRouter initialEntries={[path]}><LanguageProvider><SoulOverlayProvider><SoulButton /></SoulOverlayProvider></LanguageProvider></MemoryRouter>).container.firstElementChild!;
    const home = corner('/es');
    expect(home.className).toMatch(/hidden/);
    vi.stubGlobal('scrollY', 400);
    fireEvent.scroll(window);
    expect(home.className).not.toMatch(/hidden/);
    vi.stubGlobal('scrollY', 0);
    fireEvent.scroll(window);
    expect(home.className).toMatch(/hidden/);
    expect(corner('/es/projects').className).not.toMatch(/hidden/);
  });

  it('shows its tooltip by itself: on the home with the scroll, elsewhere after 12 seconds, and repeats until there is a conversation', () => {
    vi.useFakeTimers();
    try {
      const page = () => render(<MemoryRouter initialEntries={['/es/projects']}><LanguageProvider><SoulOverlayProvider><SoulButton /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
      const first = page();
      const tip = () => screen.queryByRole('tooltip')?.textContent;
      vi.advanceTimersByTime(11_000);
      expect(tip()).toBeUndefined();
      vi.advanceTimersByTime(1_700);
      expect(tip()).toBe('Pregunta a Soul');
      vi.advanceTimersByTime(5_000);
      expect(tip()).toBeUndefined();
      vi.advanceTimersByTime(43_500);
      expect(tip()).toBe('Pregunta a Soul');
      first.unmount();

      const home = render(<MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><SoulButton /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
      vi.advanceTimersByTime(20_000);
      expect(tip()).toBeUndefined();
      vi.stubGlobal('scrollY', 400);
      fireEvent.scroll(window);
      vi.advanceTimersByTime(700);
      expect(tip()).toBe('Pregunta a Soul');
      home.unmount();

      sessionStorage.setItem('soul-conversation', JSON.stringify([{ id: '1', role: 'user', content: 'Hola' }]));
      page();
      vi.advanceTimersByTime(12_700);
      expect(tip()).toBe('Seguir con Soul');
      vi.advanceTimersByTime(5_000);
      expect(tip()).toBeUndefined();
      vi.advanceTimersByTime(60_000);
      expect(tip()).toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });

  it('has a written answer for every question it suggests', () => {
    expect(getSoulResponse('What is Planibú?', 'en')).toContain("Álex's project"); // its accent does not make it Spanish
    for (const [lang, examples] of [['es', EXAMPLES_ES], ['en', EXAMPLES_EN]] as const) {
      for (const q of examples.slice(1)) expect(getSoulResponse(q, lang), q).not.toMatch(/no lo tengo documentado|don't have that one documented/);
    }
  });
});

it('names the social icons of the home with the Magma tooltip', async () => {
  window.scrollTo = vi.fn();
  render(<MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><Home /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
  for (const name of ['LinkedIn', 'Figma', 'Dribbble']) {
    fireEvent.pointerEnter(screen.getByRole('link', { name }), { pointerType: 'mouse' });
    await waitFor(() => expect(screen.getByRole('tooltip').textContent).toBe(name));
  }
});

it('chooses the language and the theme from one menu, and remembers the theme', async () => {
  localStorage.clear();
  const header = () => render(<MemoryRouter initialEntries={['/es']}><LanguageProvider><SoulOverlayProvider><Header /></SoulOverlayProvider></LanguageProvider></MemoryRouter>);
  const theme = () => document.documentElement.getAttribute('data-theme');
  const page = header();
  const automatic = theme();
  const [other, name] = automatic === 'light' ? ['dark', 'Oscuro'] : ['light', 'Claro'];
  fireEvent.click(screen.getByRole('button', { name: 'Idioma y tema' }));
  expect((screen.getByRole('radio', { name: 'Automático' }) as HTMLInputElement).checked).toBe(true);
  fireEvent.click(screen.getByRole('radio', { name }));
  expect(theme()).toBe(other);
  page.unmount();

  header();
  expect(theme()).toBe(other);
  fireEvent.click(screen.getByRole('button', { name: 'Idioma y tema' }));
  fireEvent.click(screen.getByRole('radio', { name: 'Automático' }));
  expect(theme()).toBe(automatic);
  fireEvent.click(screen.getByRole('radio', { name: 'English' }));
  expect(await screen.findByText('Projects')).toBeTruthy();
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(screen.queryByRole('radio')).toBeNull();
});
