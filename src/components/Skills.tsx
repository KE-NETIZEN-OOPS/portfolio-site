import Reveal from './Reveal';

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'AI & LLM systems',
    items: ['Multi-agent orchestration', 'RAG', 'MCP servers', 'Eval & regression harnesses', 'Claude API', 'OpenAI'],
  },
  {
    title: 'Backend & distributed systems',
    items: ['Node.js', 'FastAPI', 'Next.js', 'Go', 'REST', 'gRPC', 'WebSockets', 'CRDTs', 'Rate limiting'],
  },
  {
    title: 'Trading & market data',
    items: ['Event-driven backtesting', 'OHLCV aggregation', 'Signal / alert engines', 'Market-data ingestion'],
  },
  {
    title: 'Blockchain analysis & engineering',
    items: ['EVM / ERC-20 analytics', 'Wallet clustering & PnL', 'On-chain arbitrage', 'DeFi data pipelines'],
  },
  {
    title: 'SaaS & multi-tenant platforms',
    items: ['Next.js + Supabase', 'Postgres RLS', 'RBAC', 'Audit logging', 'Stripe'],
  },
  {
    title: 'Cloud, containers & ops',
    items: ['AWS', 'Docker', 'GitHub Actions CI/CD', 'Prometheus', 'Production maintenance'],
  },
  {
    title: 'Applications',
    items: ['React / Next.js', 'Android', 'CLIs', 'OAuth 2.0 integrations'],
  },
  {
    title: 'Quality',
    items: ['Vitest', 'Pytest', 'cargo test', 'go test -race', 'Zod / Pydantic'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm tracking-widest text-accent">// CAPABILITIES</h2>
        <p className="mb-10 font-display text-3xl font-semibold text-white">
          What I work with
        </p>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={(i % 4) * 0.06}>
            <div className="glass h-full rounded-2xl p-5 transition-colors hover:border-accent/30">
              <h3 className="mb-3 font-display text-sm font-semibold text-white">{g.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span key={it} className="chip px-2.5 py-0.5 text-xs">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mt-8 font-mono text-sm text-slate-500">
          Languages: <span className="text-slate-300">TypeScript · Python · Rust · Go · SQL</span>
        </p>
      </Reveal>
    </section>
  );
}
