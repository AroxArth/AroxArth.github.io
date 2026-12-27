# Software Developer profile alignment

**Objective:** Align the portfolio with the CV and LinkedIn: position as **Software Developer**, not "AI-Driven Software Architect" / "Full-Stack Junior".

**Problem:** Hero, About, Experience, SEO and README present an architect identity that does not match the actual job title; methodology (ODD/SDD/TDD) reads as identity; stack mixes core skills with tooling; projects imply ownership of client systems and expose client names.

**Scope:** Content, metadata and small a11y fixes. No redesign, no dependency changes, Liquid Glass and GSAP animations untouched.

**Constraints:** No invented facts, metrics or responsibilities. Process animation scales with `[data-phase]` count. No client code, data or credentials. Client systems described as work done at LCT Global, not owned.

**TDD:** off (copy/content changes; no test runner). Checks: `npm run build`.

**Delivery:** user explicitly asked to push everything to `main`. Branch `feat/software-developer-profile`, fast-forwarded into `main`. Forecast < 400 authored lines → single slice.

## Tasks

- [x] T1 — Hero, About, Process (shorter, ODD/SDD/TDD as practices, AI as a tool), Experience (LCT Global: Software Developer). Route: inline (copy-only edits, content already read).
- [x] T2 — Stack regrouped: Lenguajes / Frameworks / Bases de datos / Herramientas; add PHP (CCPL role); drop MCP/Engram tiles. Route: inline.
- [x] T3 — Projects: problem/solution fields, neutral roles, anonymized client names for client systems. Route: inline.
- [x] T4 — SEO (title, description, canonical, Open Graph, Twitter), a11y labels, README. Route: inline.

## Acceptance criteria

- No "AI-Driven Software Architect" / "Full-Stack Junior" left in the site or README.
- Build passes.

## Open items

- LinkedIn URL provided by the user and linked in Hero and Contact (profile itself not readable by automated fetch: HTTP 999).
- GitHub profile README and bio still say "AI-Driven Software Architect" (separate repo, out of scope).

## Evidence

- `npm run build`: passed (1 page built).
- Grep for "AI-Driven|Junior|Arquitecto|architect" in `src` and `README.md`: no matches.
