# DESIGN.md — Bagus Prasetyo Portfolio & Project Launchpad

## Design Read
Reading this as: Personal engineering homepage, live project launchpad, bilingual CV (EN/ID), and live GitHub analytics dashboard for hiring managers, technical peers, and builders, in an Architectural Ink (Titanium Light + Obsidian Contrast Stage + Klein Blue) visual language, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.

## Dials
- **ENERGY: 3 (Confident / Editorial Bold)** — Oversized tight display typography, decisive tonal banding (light titanium paper breaking into a full-bleed obsidian showcase stage), and an interactive live product launchpad.
- **RHYTHM: 3 (Asymmetric / Varied)** — Every section uses a distinct composition matching its content: 2-column asymmetric hero -> full-bleed dark interactive 2-pane launchpad stage -> sticky-left storyline + 3-act experience timeline -> tonal-band filterable flagship + 2-column case studies -> 2x2 architectural capabilities matrix -> split contact sheet.
- **MOTION: 2 (Purposeful Transitions)** — Tactile hover/active states, crisp stage transition when switching projects in the Launchpad, subtle scroll-reveal on editorial entries (`prefers-reduced-motion: reduce` disables all non-essential movement; zero endless loops or pulsing indicators).

## Identity Motif & Visual Decisions (R-31)
- **Color (R-01, R-29):** Monochrome Titanium Light (`#F6F7F9` / `#FFFFFF`) and Obsidian (`#0C1018` / `#0A0D14`) core with one deliberate accent: pure Klein Blue (`#1D4ED8` light, `#6EA8FF` dark/stage). Zero blue-purple gradients, zero ambient glows, zero decorative colored left stripes. Every foreground/background pair verified via `contrast-check.py` (all text >= 5.80:1, all interactive borders >= 3.47:1).
- **Typography (R-06):** `Bricolage Grotesque` for display headings (contemporary architectural character with crisp optical contrast, avoiding AI defaults like Inter/Geist/Space Grotesk), `DM Sans` for legible bilingual EN/ID prose, and `IBM Plex Mono` strictly for tabular numbers, release tags, dates, and concise technical metadata (never uppercase wide-tracked headers).
- **Layout & Rhythm (R-05, R-14):** Content drives every section. The Interactive Launchpad puts the 4 live AI-built products (`AgentNotch`, `WAiNK`, `KiddoPlay`, `House Airflow 3D`) front and center inside a high-contrast Obsidian stage, while Career Storyline and Selected Systems Work use light editorial typography so the CV stays easy to scan.
- **Radius & Elevation (R-11, R-12):** Crisp architectural radii (`6px` controls/buttons, `10px` panels/cards, `4px` inline tags; no uniform pill-shaped UI). Flat matte surfaces separated by hairline borders (`1px solid var(--line)`); subtle elevation shadow reserved strictly for floating mobile nav menu / active preview viewport.
- **Bespoke Product Vignettes (R-22):** Inside the Interactive Launchpad, each of the 4 shipped apps renders a faithful, handcrafted miniature representation of the actual product UI (MacBook notch monitor, WAiNK AR targeting HUD, KiddoPlay storybook tiles, and House Airflow 3D thermal cross-section).
- **Theme (R-21, R-34):** Light-first default that respects `prefers-color-scheme: dark` when no user choice is saved, with a persistent Light/Dark toggle shared across `index.html` and `analytics.html`.
- **Print / PDF CV Mode:** `@media print` swaps the interactive web view for a focused, bilingual (EN or ID) executive CV containing only high-signal highlights and 1-line live URLs for shipped personal projects.

## Core Tokens (`:root`)
### Light Mode (Default)
- `--bg: #F6F7F9`
- `--surface: #FFFFFF`
- `--surface-2: #ECEFF4`
- `--ink: #0D1017`
- `--ink-2: #434B59`
- `--ink-3: #525B6B`
- `--line: #DCE1EA`
- `--line-2: #7A8599`
- `--accent: #1D4ED8`
- `--accent-hover: #173FB3`
- `--accent-ink: #FFFFFF`
- `--accent-soft: #E8EFFD`

### Obsidian Showcase Stage (Light Mode Contrast Band)
- `--stage-bg: #0C1018`
- `--stage-surface: #141B27`
- `--stage-surface-2: #1C2536`
- `--stage-ink: #F0F4FA`
- `--stage-ink-2: #A9B5C9`
- `--stage-ink-3: #94A2B8`
- `--stage-line: #253044`
- `--stage-line-2: #667691`
- `--stage-accent: #6EA8FF`
- `--stage-accent-ink: #071122`

### Dark Mode
- `--bg: #0A0D14`
- `--surface: #121722`
- `--surface-2: #1A2130`
- `--ink: #EEF2F8`
- `--ink-2: #AAB5C8`
- `--ink-3: #93A0B8`
- `--line: #202839`
- `--line-2: #65748F`
- `--accent: #6EA8FF`
- `--accent-hover: #8BB9FF`
- `--accent-ink: #071122`
- `--accent-soft: #162540`
