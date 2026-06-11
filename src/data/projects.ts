export type Category =
  | 'AI'
  | 'Trading & Quant'
  | 'Systems & Infra'
  | 'SaaS'
  | 'Automation & Data'
  | 'Security';

export type Language = 'TypeScript' | 'Python' | 'Rust' | 'Go';

export interface Project {
  name: string;
  category: Category;
  languages: Language[];
  tagline: string;
  features: string[];
  architecture: string;
  repo: string;
}

const GH = 'https://github.com/KE-NETIZEN-OOPS';

export const PROJECTS: Project[] = [
  {
    name: 'agent-foundry',
    category: 'AI',
    languages: ['TypeScript'],
    tagline: 'Provider-agnostic framework for multi-agent systems.',
    features: [
      'Anthropic / OpenAI / Mock provider adapters behind one interface',
      'Typed tools via Zod schemas (auto JSON-Schema + validation)',
      'Agentic tool-calling loop with step budget and token accounting',
      'planner → worker → critic orchestration with a revision loop',
      'Built-in eval harness',
    ],
    architecture:
      'A single Provider interface is the only thing that touches an LLM; agents, tools, memory, orchestration, and evals are provider-neutral, so the whole stack runs offline against a MockProvider with zero API keys. 37 tests on Node 18/20/22 in CI.',
    repo: `${GH}/agent-foundry`,
  },
  {
    name: 'ragforge',
    category: 'AI',
    languages: ['Python'],
    tagline: 'Production-grade RAG core + FastAPI service.',
    features: [
      'Hybrid retrieval: Okapi BM25 + vector store fused with Reciprocal Rank Fusion',
      'Reranking and citation-aware answers',
      'Eval suite: recall@k + citation faithfulness',
      'Optional Postgres/pgvector backend + Docker Compose',
      'Deterministic, no-API-key defaults',
    ],
    architecture:
      'Embeddings, vector store, generator, and reranker all sit behind interfaces with deterministic defaults (a hashing embedder + mock generator), so the full pipeline and FastAPI endpoints are tested offline. 70 tests; CI on Python 3.10/3.11/3.12.',
    repo: `${GH}/ragforge`,
  },
  {
    name: 'mcp-toolkit',
    category: 'AI',
    languages: ['TypeScript'],
    tagline: 'A suite of Model Context Protocol servers on a shared typed framework.',
    features: [
      'Read-only SQLite explorer (rejects non-SELECT statements)',
      'Web-research server (HTTP behind a mockable Fetcher)',
      'Reminder scheduler with an injectable clock',
      'Shared core for defining tools with Zod schemas',
    ],
    architecture:
      'Built on the official @modelcontextprotocol/sdk; tool handlers are testable directly without transport or network, so the 45-test suite is fully offline.',
    repo: `${GH}/mcp-toolkit`,
  },
  {
    name: 'promptproof',
    category: 'AI',
    languages: ['Python'],
    tagline: 'Offline-testable LLM prompt regression-testing CLI.',
    features: [
      'YAML-defined test specs',
      'Assertions: contains/regex, semantic similarity, LLM-judge',
      'CI-friendly exit codes',
      'Self-contained HTML reports',
    ],
    architecture:
      'The LLM call sits behind a Model interface with a deterministic FakeModel for tests; semantic similarity uses a local deterministic embedding, so the whole tool is testable without keys.',
    repo: `${GH}/promptproof`,
  },
  {
    name: 'tickforge',
    category: 'Trading & Quant',
    languages: ['Rust'],
    tagline: 'Deterministic, event-driven backtesting engine.',
    features: [
      'Bar/CSV ingestion and a Strategy trait',
      'Portfolio with configurable fee and slippage models',
      'Metrics: total return, max drawdown, trade count',
      'SMA-crossover and mean-reversion example strategies',
      'criterion benchmarks',
    ],
    architecture:
      'An event loop feeds bars to a strategy, executes orders against a portfolio with cost models, and produces an equity curve and summary stats; deterministic so P&L is asserted exactly in tests. clippy -D warnings clean in CI.',
    repo: `${GH}/tickforge`,
  },
  {
    name: 'pulseboard',
    category: 'Trading & Quant',
    languages: ['TypeScript'],
    tagline: 'Real-time market dashboard.',
    features: [
      'WebSocket trade ingestion (Binance public stream)',
      'Server-side OHLCV candle aggregation',
      'Pluggable alert engine (price crosses, % moves, volume spikes)',
      'Live browser charting',
    ],
    architecture:
      'The market feed sits behind a Feed interface with a scripted MockFeed, so candle aggregation and alerts are unit-tested deterministically with no network.',
    repo: `${GH}/pulseboard`,
  },
  {
    name: 'chainlens',
    category: 'Trading & Quant',
    languages: ['Python'],
    tagline: 'Provider-agnostic EVM wallet analytics library + CLI.',
    features: [
      'ERC-20 transfer ingestion behind a Provider interface',
      'Average-cost realized / unrealized PnL',
      'Address-clustering heuristics (funding-source, common-counterparty)',
      'Alert rule engine',
    ],
    architecture:
      'All chain and price access is behind interfaces with offline fakes over fixture data, so the analytics core and CLI run with no RPC and no keys.',
    repo: `${GH}/chainlens`,
  },
  {
    name: 'roomcast',
    category: 'Systems & Infra',
    languages: ['Go', 'TypeScript'],
    tagline: 'Self-hostable real-time collaboration engine.',
    features: [
      'Rooms with presence (who is connected, live cursors)',
      'Conflict-free shared state via a Last-Writer-Wins map CRDT',
      'WebSocket transport',
      'Pluggable broker (in-memory + optional Redis pub/sub for multi-node)',
      'Typed TypeScript client SDK with reconnect',
    ],
    architecture:
      'A goroutine-safe room hub tracks clients, presence, and a CRDT document per room; a broker interface fans out across nodes. CRDT convergence is verified across 200 reordered-op permutations and the Go race detector runs clean in CI.',
    repo: `${GH}/roomcast`,
  },
  {
    name: 'conveyor',
    category: 'Systems & Infra',
    languages: ['Go'],
    tagline: 'Race-tested job queue.',
    features: [
      'Priority queue + worker pool with graceful shutdown',
      'Exponential-backoff-with-jitter retries',
      'Dead-letter queue',
      'REST API + Prometheus metrics',
      'In-memory or optional bbolt persistence',
    ],
    architecture:
      'Jobs flow through a Store interface (in-memory heap or durable bbolt); retries use an injectable clock so tests are fast and deterministic; the full suite passes the Go race detector.',
    repo: `${GH}/conveyor`,
  },
  {
    name: 'quotaguard',
    category: 'Systems & Infra',
    languages: ['Rust'],
    tagline: 'Composable rate-limiting library.',
    features: [
      'Token bucket, sliding window, and GCRA behind one RateLimiter trait',
      'Per-key limiting',
      'Injectable Clock',
      'criterion benchmarks',
    ],
    architecture:
      'Every limiter takes a clock, and a TestClock advances time manually, so allow/deny behavior, bursts, and refills are asserted deterministically with no real sleeps.',
    repo: `${GH}/quotaguard`,
  },
  {
    name: 'tenantkit',
    category: 'SaaS',
    languages: ['TypeScript'],
    tagline: 'Multi-tenant SaaS starter (clean-room, original code).',
    features: [
      'Organizations + memberships with roles (owner/admin/member)',
      'Role-based permission checks',
      'Expiring invitation tokens + append-only audit log',
      'Next.js App Router shell',
      'Postgres Row-Level-Security migration',
    ],
    architecture:
      'The multi-tenancy domain logic is a pure, dependency-light TypeScript module behind a TenantStore interface (in-memory for tests, Supabase adapter for production), so org/RBAC/invite/audit logic is fully unit-tested without a database.',
    repo: `${GH}/tenantkit`,
  },
  {
    name: 'job-hunt-copilot',
    category: 'Automation & Data',
    languages: ['Python'],
    tagline: 'AI job-search copilot CLI.',
    features: [
      'Ingests postings from public RSS/Atom feeds behind a JobSource interface',
      'Resume fit-scoring (deterministic lexical scorer + optional LLM scorer)',
      'SQLite application tracker (saved → applied → interviewing → offer)',
      'Tailored cover-letter drafting',
    ],
    architecture:
      'Job sources and the LLM scorer sit behind interfaces with deterministic fakes, so ranking, tracking, and drafting are fully tested offline against fixtures. 50 tests; CI on Python 3.10/3.11/3.12.',
    repo: `${GH}/job-hunt-copilot`,
  },
  {
    name: 'leadforge',
    category: 'Automation & Data',
    languages: ['TypeScript'],
    tagline: 'Lead qualification & enrichment engine.',
    features: [
      'Import leads you own from CSV/JSON; normalize + canonicalize',
      'Deterministic dedup / merge',
      'Pluggable enrichment provider',
      'Data-driven rule-based scoring into A/B/C tiers with reasons',
      'CSV/JSON export sorted by score',
    ],
    architecture:
      'Operates only on data the user provides — no scraping. Enrichment sits behind an Enricher interface (fake in tests, real provider via the user’s own key); the scorer is config-driven and pure, so all 71 tests run offline with zero runtime dependencies.',
    repo: `${GH}/leadforge`,
  },
  {
    name: 'x-signal',
    category: 'Automation & Data',
    languages: ['Go'],
    tagline: 'Rate-limited X (Twitter) ETL & signal pipeline.',
    features: [
      'Source interface: official X API v2 client, public RSS fallback, fixture fake',
      'Token-bucket rate limiter (injectable clock)',
      'Keyword / engagement / time filtering and dedup',
      'Pluggable storage (in-memory + file/SQLite)',
      'Signal aggregation: volume buckets, top authors, keyword frequency',
    ],
    architecture:
      'The API client is built against X API v2 but exercised only against an httptest mock in CI — never the live network; it uses the user’s own bearer token with polite rate limiting, respecting provider Terms of Service.',
    repo: `${GH}/x-signal`,
  },
  {
    name: 'lucid-scanner',
    category: 'Security',
    languages: ['Python'],
    tagline: 'Stack-aware web security auditor (authorized-use only).',
    features: [
      'Detects the target stack (WordPress, Next.js/Vercel, Astro, Rails/Devise)',
      'DNS/SPF/DMARC, security headers, exposed config files',
      'Safe error-based SQLi probes + secret-leak detection',
      'Prioritized reports: evidence, impact, and a specific fix per finding',
    ],
    architecture:
      'A stack detector classifies the target from one homepage fetch, then phase modules run the applicable checks; read-only by default with an identifiable audit signature.',
    repo: `${GH}/lucid-scanner`,
  },
];

export interface MiniProject {
  name: string;
  stack: string;
  description: string;
  repo: string;
}

export const ADDITIONAL: MiniProject[] = [
  { name: 'tradeflow-dashboard', stack: 'TypeScript · Postgres', description: 'Trading-flow dashboard over a PL/pgSQL backend', repo: `${GH}/tradeflow-dashboard` },
  { name: 'titan-watch', stack: 'TypeScript', description: 'Monitoring / watchlist dashboard', repo: `${GH}/titan-watch` },
  { name: 'glyph-alpha-panel', stack: 'TypeScript', description: 'Alpha-signal control panel', repo: `${GH}/glyph-alpha-panel` },
  { name: 'theperfectgiftbox', stack: 'TypeScript · Postgres', description: 'E-commerce storefront', repo: `${GH}/theperfectgiftbox` },
  { name: 'analyzer', stack: 'Rust · Python', description: 'Market / data analyzer', repo: `${GH}/analyzer` },
  { name: 'Clubmillies', stack: 'Python', description: 'MetaTrader 5 gold-trading bot', repo: `${GH}/Clubmillies` },
  { name: 'simulation_optimizer', stack: 'Python', description: 'Simulation parameter optimizer', repo: `${GH}/simulation_optimizer` },
  { name: 'wix-hubspot-integration', stack: 'JavaScript', description: 'Bi-directional Wix ↔ HubSpot contact sync (OAuth 2.0)', repo: `${GH}/wix-hubspot-integration` },
  { name: 'call_forwarder', stack: 'Python', description: 'Call-forwarding automation service', repo: `${GH}/call_forwarder` },
  { name: 'Vulnerability-scout', stack: '—', description: 'Security-audit tooling', repo: `${GH}/Vulnerability-scout` },
];
