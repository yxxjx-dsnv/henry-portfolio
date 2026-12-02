import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import { MemoryRouter, useNavigate, type NavigateFunction } from 'react-router-dom';
import App from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>,
  );
}

test('renders Home at /', () => {
  renderAt('/');
  expect(screen.getByRole('heading', { name: 'Henry Kim' })).toBeInTheDocument();
});

test('renders Projects at /projects', () => {
  renderAt('/projects');
  expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
});

test('renders the Writing list at /writing, newest first', () => {
  renderAt('/writing');
  expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
  const links = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('/writing/'));
  expect(links.map((a) => a.textContent)).toEqual(['Hector and the Search for Happiness', 'To the moon and back', 'A way of life', 'Learnings from past three years']);
  expect(screen.getByText('November 18, 2026')).toBeInTheDocument();
});

test('each piece opens on its own page', () => {
  renderAt('/writing/a-way-of-life');
  expect(screen.getByRole('heading', { name: 'A way of life' })).toBeInTheDocument();
  expect(screen.getByText(/chase butterflies/)).toBeInTheDocument();
});

test('the old /essays address still finds the essay', () => {
  renderAt('/essays');
  expect(screen.getByRole('heading', { name: 'Learnings from past three years' })).toBeInTheDocument();
});

test('renders Education at /education', () => {
  renderAt('/education');
  expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
});

test('route changes set a page-specific tab title', () => {
  renderAt('/writing');
  expect(document.title).toBe('Writing — Henry Kim');
});

test('unknown paths render the quiet 404 page', () => {
  renderAt('/does-not-exist');
  expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/');
  expect(document.title).toBe('Not Found — Henry Kim');
});

test('number keys quietly navigate between pages', () => {
  renderAt('/');
  fireEvent.keyDown(document, { key: '4' });
  expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
  fireEvent.keyDown(document, { key: '2' });
  expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
});

test('colophon page renders with the printer mark', () => {
  renderAt('/colophon');
  expect(screen.getByRole('heading', { name: 'Colophon' })).toBeInTheDocument();
  expect(screen.getByText(/build \d{4}-\d{2}-\d{2}/)).toBeInTheDocument();
  expect(document.title).toBe('Colophon — Henry Kim');
});

test('cmd+K opens the switchboard and Enter jumps to a filtered page', async () => {
  renderAt('/');
  fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
  const input = await screen.findByPlaceholderText('Type a page or action…');
  await userEvent.type(input, 'writ');
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
});

test('the traveling nav dot exists in the sidebar', () => {
  renderAt('/');
  expect(document.querySelector('.nav-dot')).toBeTruthy();
});

test('Home always serves a quote with an author', () => {
  renderAt('/');
  const quote = document.querySelector('.hero-quote');
  expect(quote).toBeTruthy();
  expect(quote!.querySelector('.hero-quote-author')!.textContent).toMatch(/^— /);
});

test('404 hosts the lost dot', () => {
  renderAt('/nowhere');
  expect(screen.getByText(/One dot did get lost/)).toBeInTheDocument();
});

test('in-session hash navigation redirects (#essays -> the essay) — BUG-6', () => {
  renderAt('/');
  window.location.hash = '#essays';
  fireEvent(window, new Event('hashchange'));
  expect(screen.getByRole('heading', { name: 'Learnings from past three years' })).toBeInTheDocument();
  window.location.hash = '';
});

test('shell controls are real buttons — BUG-4', () => {
  renderAt('/');
  expect(screen.getByRole('button', { name: 'Open navigation' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Close navigation' })).toBeInTheDocument();
});

test('clicking the logo toggles the dark-mode body class', async () => {
  document.body.className = '';
  localStorage.clear();
  renderAt('/');
  await userEvent.click(screen.getByAltText('Logo'));
  expect(document.body.classList.contains('dark-mode')).toBe(true);
});

test('the badge cover greets an arrival, but coming back Home lands on the site', () => {
  const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
    return this.classList.contains('badge-cover') ? 900 : 0;
  });
  const scroll = vi.spyOn(window, 'scrollTo');
  renderAt('/');
  expect(scroll).toHaveBeenLastCalledWith({ top: 0, behavior: 'instant' });
  fireEvent.keyDown(document, { key: '4' }); // off to Writing…
  fireEvent.keyDown(document, { key: '1' }); // …and back Home
  expect(scroll).toHaveBeenLastCalledWith({ top: 900, behavior: 'instant' });
  height.mockRestore();
  scroll.mockRestore();
});

test('Back returns to where the reader was; a new page starts at the top', () => {
  let y = 0;
  const scrollY = vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => y);
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(((o: ScrollToOptions) => {
    y = o.top ?? y;
  }) as typeof window.scrollTo);
  let nav!: NavigateFunction;
  function Grab() {
    nav = useNavigate();
    return null;
  }
  sessionStorage.clear();
  render(
    <MemoryRouter
      initialEntries={[{ pathname: '/projects', key: 'start' }]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
      <Grab />
    </MemoryRouter>,
  );
  // read down the Projects page…
  y = 1630;
  fireEvent.scroll(window);
  // …open another page: it starts at the top
  act(() => nav('/education'));
  expect(y).toBe(0);
  y = 400;
  fireEvent.scroll(window);
  // Back: Projects where it was left; Forward: Education where it was left
  act(() => nav(-1));
  expect(y).toBe(1630);
  act(() => nav(1));
  expect(y).toBe(400);
  scrollY.mockRestore();
  scrollTo.mockRestore();
});

test('the phone drawer stays open for taps inside it, and closes outside, on Escape, and on a page link', async () => {
  const { container } = renderAt('/projects');
  const drawer = container.querySelector('.sidebar')!;
  const open = () => fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  open();
  expect(drawer).toHaveClass('open');
  fireEvent.click(screen.getByRole('button', { name: 'Toggle dark mode' })); // inside: stays open
  expect(drawer).toHaveClass('open');
  fireEvent.click(container.querySelector('.content-wrapper')!); // outside
  expect(drawer).not.toHaveClass('open');
  open();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(drawer).not.toHaveClass('open');
  open();
  await userEvent.click(screen.getByRole('link', { name: 'Writing' }));
  expect(drawer).not.toHaveClass('open');
  expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
});
