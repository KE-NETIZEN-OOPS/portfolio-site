import { Github } from 'lucide-react';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Reveal from './components/Reveal';

export default function App() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />

        <section id="contact" className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <Reveal>
            <h2 className="mb-3 font-mono text-sm tracking-widest text-accent">// CONTACT</h2>
            <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Let's build something durable.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Available for engagements in AI engineering, fintech infrastructure, and SaaS
              platforms. The code speaks for itself — start with the repositories.
            </p>
            <a
              href="https://github.com/KE-NETIZEN-OOPS"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              <Github size={18} /> github.com/KE-NETIZEN-OOPS
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8 text-center">
        <p className="font-mono text-xs text-slate-600">
          © 2026 Abed Kamau · Built with React, Vite &amp; Framer Motion
        </p>
      </footer>
    </>
  );
}
