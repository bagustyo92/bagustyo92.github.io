# Guide: Expanding Past Projects with Claude (Work / Personal Context)

This repository keeps all portfolio content (Web, Bilingual EN/ID, and Print PDF CV) inside a single structured file: [`data.js`](../data.js).

When you want to expand case studies from previous roles (e.g., **Shopee**, **eDOT**, **Blue Bird Group**, **TaniHub**, **Nusatek**, **Bukalapak**, or newer **Mekari** work), paste the prompt below to Claude in your work or notes environment.

---

## 1. Copy-Paste Prompt for Claude

```text
I want to add 2-4 production engineering case studies from my work here to my personal portfolio (`bagustyo92.github.io`, file `data.js`).

### Step 1: Collect verifiable facts
Inspect my git commits, merged PRs, RFCs, ADRs, or technical notes that I authored (or ask me if a detail is missing).
Focus on:
- Hard system-design trade-offs, migrations, integrations, reliability fixes, or security work
- Measurable outcomes ONLY if they are real and verifiable from git/docs (never invent percentages, latency drops, or user counts)

### Step 2: Sanitize for a public portfolio
STRICTLY strip or generalize:
- Proprietary client names, internal hostnames, credentials, tokens, or NDA-restricted business metrics
- Internal-only URLs or private repo paths (public-safe ticket codes or high-level domain labels are fine only if appropriate)

### Step 3: Copywriting rules (Antislop standard)
- NEVER use em dashes (`—`) or double hyphens (`--`). Use commas, periods, colons, or parentheses instead.
- NEVER use AI buzzwords (no "seamless", "revolutionary", "cutting-edge", "robust", "leverage", "unlock", "elevate", "game-changer", "testament", "journey").
- Write in clear, direct first-person or active engineering prose. No emojis.
- Provide BOTH natural English (`en`) and natural Indonesian (`id`, keep technical terms natural like "rate limit", "monolit", "rollback", not stiff translations).

### Step 4: Output exact `data.js` entries
Return valid JavaScript objects ready to append to `window.PORTFOLIO_DATA.caseStudies` in `data.js` using this EXACT schema:

{
  id: 'unique-kebab-slug',
  company: 'Shopee', // Exact company name; auto-generates a filter button on the site
  domain: 'Architecture', // e.g. 'Security', 'Reliability', 'Architecture', 'Product Systems', 'Tooling', 'AI Platform'
  domainLabel: { en: 'Architecture', id: 'Arsitektur' },
  featured: false, // Keep true on ONLY 1 flagship case study total
  printHighlight: false, // Set true only if this should appear in the 2-page PDF CV (keep max 4-5 true total)
  kicker: 'Cross-Border 3PL · 2023 - 2024',
  title: {
    en: 'Clear, concrete title describing what was solved (max ~85 chars)',
    id: 'Judul jelas dan konkret dalam Bahasa Indonesia (maks ~85 karakter)'
  },
  problem: {
    en: '2-3 sentences explaining the production bottleneck or risk.',
    id: '2-3 kalimat menjelaskan bottleneck atau risiko produksi.'
  },
  approach: {
    en: '2-3 sentences explaining the architecture, rollout safety, and key technical decisions.',
    id: '2-3 kalimat menjelaskan arsitektur, keamanan rollout, dan keputusan teknis utama.'
  },
  outcome: {
    en: '1-2 sentences stating real, verifiable impact and any honest trade-offs.',
    id: '1-2 kalimat berisi dampak nyata yang terverifikasi beserta trade-off secara jujur.'
  },
  printSummary: {
    en: 'One tight sentence (max ~170 chars) used exclusively in the exported PDF CV.',
    id: 'Satu kalimat padat (maks ~170 karakter) khusus untuk versi cetak PDF CV.'
  },
  tech: ['Go', 'Kafka', 'gRPC', 'Redis'] // 3-6 concise tags
}

Also, if my `jobs` entry in `data.js` should be updated with stronger verified bullets (for both `bullets` on web and concise `printBullets` for PDF), output a matching patch snippet separately.
```

---

## 2. How to Insert the Output into This Repo

1. Open [`data.js`](../data.js) and locate `caseStudies: [`.
2. Paste the new object(s) into the `caseStudies` array (put newer or higher-impact projects near the top; keep `featured: true` on **one** lead item so the asymmetric layout stays balanced).
3. If you want a newly added case study to appear in the exported PDF CV, set `printHighlight: true` (aim for **4 to 5** items with `printHighlight: true` so the printed CV stays tight at 2 pages).
4. Optional: Update the matching role under `jobs: [` (`bullets` for full web view, `printBullets` for tight PDF CV view).

### What updates automatically (zero HTML/CSS edits needed)
- **Filter bar in Section 03 (`Selected Systems Work`):** Any new `company` value (e.g., `Shopee`, `eDOT`, `Blue Bird Group`) automatically generates a working filter button in both EN and ID.
- **Bilingual toggle (`EN | ID`):** Switching language updates titles, Problem/Approach/Outcome, and filter counts live.
- **PDF Export (`Export CV (PDF)` / `Cmd+P`):** Automatically renders `printSummary` for every case study where `printHighlight: true` in whichever language is active.

---

## 3. Quick Verification Before Pushing

Run locally before `git push`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` and verify:
1. No browser console errors (catches missing commas or syntax issues in `data.js`).
2. Click your new company filter button in **03 / Selected Systems Work**.
3. Toggle **EN / ID** and verify both languages read cleanly.
4. Click **Export CV (PDF)** (or press `Cmd+P`) in both **EN** and **ID** to confirm page breaks look clean and stay concise.
5. Check for stray em dashes (`—`):
   ```bash
   grep -n "—" data.js || echo "Clean: zero em dashes"
   ```
