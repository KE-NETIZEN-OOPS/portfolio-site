import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm tracking-widest text-accent">// ABOUT</h2>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="space-y-5 text-lg leading-relaxed text-slate-300">
          <p>
            I'm a full-stack engineer working across AI, fintech, and SaaS. I turn fuzzy problems
            into small, well-bounded systems with explicit interfaces — the kind of code a teammate
            can read, extend, and trust on day one.
          </p>
          <p>
            There's a throughline across everything I build: external dependencies — LLMs,
            databases, market feeds, blockchain RPCs, third-party APIs — sit behind interfaces with
            deterministic mocks. So the full system is{' '}
            <span className="text-white">tested offline with no secrets</span>, CI runs{' '}
            <span className="text-white">green on every push</span>, and each repository ships with
            an architecture diagram and an honest scope section. I design for correctness and
            longevity, not demos.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
