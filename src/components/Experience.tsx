import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import Reveal from './Reveal';

interface Role {
  title: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  current?: boolean;
}

const ROLES: Role[] = [
  {
    title: 'Senior Software Engineer & AI Automation Specialist',
    company: 'TYTOS GmbH',
    location: 'Switzerland',
    period: '01/2025 – Present',
    current: true,
    points: [
      'Built automation tooling that cut manual work substantially across internal operations',
      'Led delivery of AI solutions driving efficiency and product innovation',
      'Mentored junior developers and set engineering standards',
    ],
  },
  {
    title: 'AI Engineer (Contract)',
    company: 'Sajinth Partners',
    location: 'Lucerne, Switzerland',
    period: '12/2025 – 05/2026',
    points: [
      'Built and deployed agentic AI systems, RAG applications, and workflow automation with LLMs',
      'Developed AI agents with tool use, memory, and multi-step reasoning',
      'Integrated AI with APIs, databases, and CRM/enterprise systems',
      'Designed scalable, production-ready AI apps with monitoring and evaluation frameworks',
    ],
  },
  {
    title: 'Flutter Developer',
    company: 'WhatBytes',
    location: 'Remote',
    period: '11/2024 – 01/2025',
    points: [
      'Designed and shipped mobile app features in Flutter',
      'Delivered with cross-functional teams under tight deadlines',
    ],
  },
  {
    title: 'Freelance Developer',
    company: 'Self-employed',
    location: 'Nairobi, Kenya',
    period: '09/2022 – 03/2025',
    points: [
      'Built inventory-management systems and developer utilities in Flutter',
      'Built a hospital chatbot (Python) for appointment scheduling',
      'Built a gig-worker task-management app on Firebase with clean architecture',
    ],
  },
];

const EDUCATION = [
  { degree: 'B.Sc. Software Engineering', school: 'KCA University' },
  { degree: 'Artificial Intelligence', school: 'ALX Africa' },
  { degree: 'B.Sc. Entrepreneurship', school: 'JKUAT' },
  { degree: 'Cybersecurity', school: 'IBM' },
];

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm tracking-widest text-accent">// EXPERIENCE</h2>
        <p className="mb-10 font-display text-3xl font-semibold text-white">Professional journey</p>
      </Reveal>

      <div className="relative border-l border-white/10 pl-6">
        {ROLES.map((r, i) => (
          <Reveal key={r.company + r.period} delay={i * 0.05}>
            <div className="relative mb-9">
              <span
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 ${
                  r.current ? 'border-accent bg-accent animate-pulse-glow' : 'border-slate-600 bg-ink-900'
                }`}
              />
              <div className="glass rounded-2xl p-5 transition-colors hover:border-accent/30">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-white">{r.title}</h3>
                  <span className="font-mono text-xs text-slate-500">{r.period}</span>
                </div>
                <p className="mt-0.5 flex items-center gap-2 text-sm text-accent-soft">
                  <Briefcase size={14} /> {r.company}
                  <span className="text-slate-600">·</span>
                  <MapPin size={13} className="text-slate-500" />
                  <span className="text-slate-400">{r.location}</span>
                </p>
                <ul className="mt-3 space-y-1.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-slate-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <h3 className="mb-4 mt-4 flex items-center gap-2 font-display text-sm font-semibold text-white">
          <GraduationCap size={16} className="text-accent" /> Education & certifications
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <p className="text-sm text-slate-200">{e.degree}</p>
              <p className="font-mono text-xs text-slate-500">{e.school}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
