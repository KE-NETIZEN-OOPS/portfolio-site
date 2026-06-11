import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS, ADDITIONAL, type Category, type Project } from '../data/projects';
import Reveal from './Reveal';

const CATEGORIES: (Category | 'All')[] = [
  'All',
  'AI',
  'Trading & Quant',
  'Systems & Infra',
  'SaaS',
  'Automation & Data',
  'Security',
];

const CAT_COLOR: Record<Category, string> = {
  AI: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/[0.06]',
  'Trading & Quant': 'text-emerald-300 border-emerald-400/30 bg-emerald-400/[0.06]',
  'Systems & Infra': 'text-sky-300 border-sky-400/30 bg-sky-400/[0.06]',
  SaaS: 'text-violet-300 border-violet-400/30 bg-violet-400/[0.06]',
  'Automation & Data': 'text-amber-300 border-amber-400/30 bg-amber-400/[0.06]',
  Security: 'text-rose-300 border-rose-400/30 bg-rose-400/[0.06]',
};

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [active, setActive] = useState<Project | null>(null);

  const shown = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm tracking-widest text-accent">// SELECTED WORK</h2>
        <p className="mb-8 font-display text-3xl font-semibold text-white">
          Production systems, end to end
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-all ${
                filter === c
                  ? 'border-accent/60 bg-accent/10 text-white'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.button
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(p)}
              whileHover={{ y: -6 }}
              className="group glass relative overflow-hidden rounded-2xl p-5 text-left transition-colors hover:border-accent/40"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.07] opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-mono text-lg font-medium text-white">{p.name}</h3>
                <span className="font-mono text-xs text-slate-500">{p.languages.join(' · ')}</span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
              <div className="flex items-center justify-between">
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${CAT_COLOR[p.category]}`}>
                  {p.category}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Tested · CI · Documented
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Additional projects */}
      <Reveal delay={0.05}>
        <h3 className="mb-4 mt-16 font-mono text-sm tracking-widest text-slate-500">
          // ADDITIONAL PROJECTS
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {ADDITIONAL.map((m) => (
            <a
              key={m.name}
              href={m.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition-colors hover:border-accent/30"
            >
              <div>
                <span className="font-mono text-sm text-slate-200">{m.name}</span>
                <span className="ml-2 text-xs text-slate-500">{m.description}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">{m.stack}</span>
            </a>
          ))}
        </div>
      </Reveal>

      {/* Detail modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-7"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full border border-white/10 p-1.5 text-slate-400 transition-colors hover:text-white"
              >
                <X size={18} />
              </button>

              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${CAT_COLOR[active.category]}`}>
                {active.category}
              </span>
              <h3 className="mt-3 font-mono text-2xl font-medium text-white">{active.name}</h3>
              <p className="mt-1 font-mono text-xs text-slate-500">{active.languages.join(' · ')}</p>
              <p className="mt-4 text-slate-300">{active.tagline}</p>

              <h4 className="mb-2 mt-6 font-display text-sm font-semibold text-accent">Key features</h4>
              <ul className="space-y-1.5">
                {active.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent/70" />
                    {f}
                  </li>
                ))}
              </ul>

              <h4 className="mb-2 mt-6 font-display text-sm font-semibold text-accent">How it works</h4>
              <p className="text-sm leading-relaxed text-slate-400">{active.architecture}</p>

              <a
                href={active.repo}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
              >
                <Github size={16} /> View on GitHub
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
