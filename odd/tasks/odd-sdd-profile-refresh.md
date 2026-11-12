# ODD + SDD profile refresh

**Objective:** Present the real workflow (ODD by default, SDD when ambiguity demands it) on the portfolio and modernize the GitHub profile README.

**Problem:** The portfolio and profile README describe only SDD; the README layout is dated (giphy, plain badge lists, no featured projects or portfolio link).

**Scope:** Copy/content only. No animation, layout, or dependency changes.
- Portfolio (`AroxArth.github.io`, branch `feat/odd-sdd-process`): Process, About, Experience copy.
- Profile (`AroxArth/AroxArth`, branch `docs/profile-readme-refresh`): README rewrite.

**Constraints:** Process animation scales with `[data-phase]` count (`src/scripts/animations.ts:72-75`), so phases can change freely.

**TDD:** off (copy-only changes; no test runner in the project). Checks: `npm run build`.

**Delivery strategy:** single-pr per repo (forecast < 400 authored lines).

## Tasks

- [x] T1 — Portfolio: rewrite Process phases as ODD with SDD branch; mention ODD in About/Experience. Route: inline (small copy edits in 3 files). Check: `npm run build`.
- [x] T2 — Profile README rewrite (portfolio link, ODD + SDD flow, featured projects, compact stack). Route: inline (single file). Check: structural readback.

- [x] T3 — Stack: add Kotlin, Python, Java and an "IA y tooling" group (Claude Code, MCP, Engram); "Recién egresado" → "Egresado" in Hero/About; AI tooling badges in README. Route: inline. Check: `npm run build`.
- [x] T4 — Portfolio projects: add TattooView, Tarjeta Mascotas NFC, Carlos Ayasta web, copiloto-llamada. Route: delegated (4+ files to map). Check: `npm run build` passed; commit `514b067`.
- [x] T5 — Profile README: EN/ES with language switch, animated header (capsule-render, typing SVG), custom animated ODD+SDD diagram (`assets/odd-flow.{en,es}.svg`), featured projects incl. TattooView and copiloto-llamada. Route: inline. Check: SVGs rendered in headless Edge; external image URLs return 200.

## Acceptance criteria

- Process section shows the ODD flow and names SDD as the formal branch.
- README links the portfolio, explains ODD + SDD, and features public projects.
- Build passes.

## Progress / evidence

- T1: `npm run build` passed; commit `3af09ec` on `feat/odd-sdd-process`. Review assess: medium, `under_budget` (not due).
- T2: skillicons URLs return 200; commit `eca507d` on `docs/profile-readme-refresh` (AroxArth/AroxArth). Passive docs change.

## Next step

User decides push/PR for both branches and which follow-up improvements to take.
