import { Github, Linkedin, Mail, MessageCircle, MapPin } from 'lucide-react';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Reveal from './components/Reveal';

const CONTACTS = [
  { icon: Mail, label: 'abedkamau1@gmail.com', href: 'mailto:abedkamau1@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/abed-kamau/' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/KE-NETIZEN-OOPS' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/254768903069' },
];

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
        <Experience />

        <section id="contact" className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <Reveal>
            <h2 className="mb-3 font-mono text-sm tracking-widest text-accent">// CONTACT</h2>
            <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Let's build something durable.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Available for engagements in AI engineering, fintech infrastructure, and SaaS
              platforms.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-slate-500">
              <MapPin size={14} /> Nairobi, Kenya · remote-friendly
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-slate-200 transition-colors hover:border-accent/50 hover:text-white"
                >
                  <c.icon size={16} /> {c.label}
                </a>
              ))}
            </div>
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
