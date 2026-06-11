import { motion } from 'framer-motion';
import { ArrowRight, Github, FileText } from 'lucide-react';

const LANGS = ['TypeScript', 'Python', 'Rust', 'Go'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-6">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl"
      >
        <motion.p
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.06] px-4 py-1.5 font-mono text-xs tracking-wider text-accent-soft"
        >
          <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-accent" />
          AVAILABLE FOR ENGINEERING ENGAGEMENTS
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Abed Kamau
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-2xl font-display text-xl font-medium text-slate-200 sm:text-2xl"
        >
          Senior Software &amp; AI Engineer building{' '}
          <span className="accent-text">multi-agent AI systems</span>,{' '}
          <span className="accent-text">trading &amp; market-data infrastructure</span>, and{' '}
          <span className="accent-text">multi-tenant SaaS platforms</span>.
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
          I design production systems and own them end to end — architecture, implementation,
          containerization, deployment, and maintenance. Every project is tested offline, runs
          green in CI, and ships with real documentation.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
          >
            View projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="https://github.com/KE-NETIZEN-OOPS"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/50 hover:text-white"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/50 hover:text-white"
          >
            <FileText size={16} /> Résumé
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-2">
          {LANGS.map((l) => (
            <span key={l} className="chip font-mono text-xs">
              {l}
            </span>
          ))}
          <span className="chip font-mono text-xs text-accent-soft">
            15+ open-source projects · all CI-green
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
