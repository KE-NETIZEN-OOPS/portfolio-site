#!/usr/bin/env python3
"""Generate a clean, ATS-friendly one-page resume PDF into public/resume.pdf.

Run: python scripts/build_resume.py
Content is sourced from the same CV data shown on the site. Edit here and
re-run to regenerate.
"""
from pathlib import Path

from reportlab.lib.pagesizes import LETTER
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT

ACCENT = HexColor("#0d9488")
INK = HexColor("#0f172a")
GREY = HexColor("#475569")

OUT = Path(__file__).resolve().parent.parent / "public" / "resume.pdf"

styles = getSampleStyleSheet()
H_NAME = ParagraphStyle("name", parent=styles["Title"], fontName="Helvetica-Bold",
                        fontSize=22, textColor=INK, spaceAfter=2, alignment=TA_LEFT)
H_TITLE = ParagraphStyle("title", parent=styles["Normal"], fontName="Helvetica",
                         fontSize=11.5, textColor=ACCENT, spaceAfter=4)
CONTACT = ParagraphStyle("contact", parent=styles["Normal"], fontName="Helvetica",
                         fontSize=8.5, textColor=GREY, spaceAfter=2, leading=12)
SECTION = ParagraphStyle("section", parent=styles["Heading2"], fontName="Helvetica-Bold",
                         fontSize=10.5, textColor=INK, spaceBefore=10, spaceAfter=3)
ROLE = ParagraphStyle("role", parent=styles["Normal"], fontName="Helvetica-Bold",
                      fontSize=10, textColor=INK, spaceAfter=0)
META = ParagraphStyle("meta", parent=styles["Normal"], fontName="Helvetica-Oblique",
                      fontSize=8.5, textColor=GREY, spaceAfter=2)
BODY = ParagraphStyle("body", parent=styles["Normal"], fontName="Helvetica",
                      fontSize=9, textColor=HexColor("#1e293b"), leading=12.5, spaceAfter=1)
SUMMARY = ParagraphStyle("summary", parent=BODY, fontSize=9.5, leading=13)


def bullet(text: str) -> Paragraph:
    return Paragraph(f"&bull;&nbsp;&nbsp;{text}", BODY)


def rule():
    return HRFlowable(width="100%", thickness=0.6, color=HexColor("#cbd5e1"),
                      spaceBefore=2, spaceAfter=5)


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUT), pagesize=LETTER,
        leftMargin=0.7 * inch, rightMargin=0.7 * inch,
        topMargin=0.6 * inch, bottomMargin=0.5 * inch,
        title="Abed Kamau — Resume", author="Abed Kamau",
    )
    e = []
    e.append(Paragraph("Abed Kamau", H_NAME))
    e.append(Paragraph("Senior Software &amp; AI Engineer", H_TITLE))
    e.append(Paragraph(
        "Nairobi, Kenya (remote-friendly) &nbsp;|&nbsp; abedkamau1@gmail.com "
        "&nbsp;|&nbsp; +254 768 903 069<br/>"
        "github.com/KE-NETIZEN-OOPS &nbsp;|&nbsp; linkedin.com/in/abed-kamau",
        CONTACT))
    e.append(rule())

    e.append(Paragraph("SUMMARY", SECTION))
    e.append(Paragraph(
        "Software &amp; AI engineer who designs and ships production systems across AI, fintech, "
        "and SaaS, and owns them end to end — architecture, implementation, containerization, "
        "deployment, and maintenance. Builds multi-agent AI frameworks, real-time and distributed "
        "infrastructure, trading and on-chain analytics, and multi-tenant platforms. Optimizes for "
        "correctness and longevity: well-bounded services, comprehensive offline tests, CI on every "
        "push, and real documentation.", SUMMARY))

    e.append(Paragraph("EXPERIENCE", SECTION))
    roles = [
        ("Senior Software Engineer &amp; AI Automation Specialist", "TYTOS GmbH — Switzerland",
         "01/2025 – Present", [
             "Built automation tooling that cut manual work substantially across internal operations.",
             "Led delivery of AI solutions driving efficiency and product innovation.",
             "Mentored junior developers and established engineering standards.",
         ]),
        ("AI Engineer (Contract)", "Sajinth Partners — Lucerne, Switzerland", "12/2025 – 05/2026", [
            "Built and deployed agentic AI systems, RAG applications, and workflow automation with LLMs.",
            "Developed AI agents with tool use, memory, and multi-step reasoning.",
            "Integrated AI with APIs, databases, and CRM/enterprise systems; added monitoring and evaluation.",
        ]),
        ("Flutter Developer", "WhatBytes — Remote", "11/2024 – 01/2025", [
            "Designed and shipped mobile app features in Flutter with cross-functional teams.",
        ]),
        ("Freelance Developer", "Self-employed — Nairobi, Kenya", "09/2022 – 03/2025", [
            "Built inventory-management systems, a Python hospital chatbot, and a Firebase gig-worker app.",
        ]),
    ]
    for title, org, period, points in roles:
        head = Table([[Paragraph(title, ROLE), Paragraph(period, META)]],
                     colWidths=[4.9 * inch, 2.2 * inch])
        head.setStyle(TableStyle([
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]))
        e.append(head)
        e.append(Paragraph(org, META))
        for p in points:
            e.append(bullet(p))
        e.append(Spacer(1, 3))

    e.append(Paragraph("SELECTED PROJECTS (open source)", SECTION))
    projects = [
        ("agent-foundry", "Provider-agnostic TypeScript framework for multi-agent systems (tools, orchestration, evals)."),
        ("ragforge", "Production RAG core + FastAPI: hybrid retrieval (BM25 + vector + RRF), reranking, eval suite."),
        ("roomcast", "Real-time collaboration engine in Go: presence + CRDT shared state over WebSockets, TS client SDK."),
        ("tickforge", "Event-driven backtesting engine in Rust with fee/slippage models and benchmarks."),
        ("conveyor", "Race-tested Go job queue: worker pool, backoff retries, dead-letter queue, Prometheus metrics."),
    ]
    for name, desc in projects:
        e.append(Paragraph(f"<b>{name}</b> — {desc}", BODY))

    e.append(Paragraph("SKILLS", SECTION))
    e.append(Paragraph(
        "<b>Languages:</b> TypeScript, Python, Rust, Go, SQL<br/>"
        "<b>AI/LLM:</b> Multi-agent orchestration, RAG, MCP, eval harnesses, Claude &amp; OpenAI APIs<br/>"
        "<b>Backend:</b> Node.js, FastAPI, Next.js, REST/gRPC/WebSockets, CRDTs, rate limiting<br/>"
        "<b>Cloud &amp; ops:</b> AWS, Docker, GitHub Actions CI/CD, Prometheus, production maintenance<br/>"
        "<b>Data &amp; chain:</b> PostgreSQL, pgvector, EVM/ERC-20 analytics, on-chain arbitrage", BODY))

    e.append(Paragraph("EDUCATION &amp; CERTIFICATIONS", SECTION))
    e.append(Paragraph(
        "B.Sc. Software Engineering — KCA University &nbsp;&bull;&nbsp; "
        "Artificial Intelligence — ALX Africa<br/>"
        "B.Sc. Entrepreneurship — JKUAT &nbsp;&bull;&nbsp; Cybersecurity — IBM", BODY))

    doc.build(e)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
