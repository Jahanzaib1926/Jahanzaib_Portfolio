import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Intro } from './components/Intro';
import { Hero } from './pages/Hero';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { Skills, About, Process, Faq, Contact } from './pages/Sections';

function App() {
  useEffect(() => {
    // Reveal-on-scroll for any element with .reveal (also picks up elements added later).
    const io = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Deep links like /#work still work once, then the hash is cleared so the URL stays clean.
    const id = location.hash.slice(1);
    const t = id
      ? setTimeout(() => {
          document.getElementById(id)?.scrollIntoView();
          history.replaceState(null, '', location.pathname + location.search);
        }, 150)
      : undefined;

    // In-page links (#work, #contact, #top…) scroll smoothly without adding "#…" to the URL.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const target = a.getAttribute('href')!.slice(1);
      if (target === 'top' || !target) scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('click', onClick);
      if (t) clearTimeout(t);
    };
  }, []);

  return (
    <ThemeProvider>
      <Intro />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work />
        <Skills />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

export default App;
