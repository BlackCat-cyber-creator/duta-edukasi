# Official Olympiad Source Inventory — Batch 1

> Prepared: 2026-12-10 · Scope: first public-source batch for the Olympiad paper pipeline
> Archive pages inspected: IPhO, IChO, IOAA, IESO, IEO, IOI, IBO
> Downloads land in `content-inbox/official/` (gitignored). Only this document and nothing else is tracked.

## 1. Result at a glance

| Metric | Value |
| --- | --- |
| Sources inventoried | 7 |
| Sources with downloads | 5 (IPhO, IChO, IOAA, IEO, IOI) |
| Sources blocked | 1 (IESO — network/TLS block, see §3.4) |
| Sources inventory-only | 1 (IBO — password-protected, see §3.7) |
| Files downloaded | 15 PDFs |
| Total bytes | 62,184,958 B (59.30 MB) of the 150 MB budget |
| Validation | 15/15 start with `%PDF-`, 15/15 have `%%EOF`, 0 encrypted, 0 corrupt |
| Manifest | `content-inbox/official/manifest.json` (path, source, url, pageUrl, title, year, license, downloadedAt, bytes, sha256, pages) |

Method: archive pages were read with a plain HTTP GET (no JS execution, no login), `robots.txt` was checked per host before downloading, files were fetched **sequentially** with a 1.5 s delay and a normal browser User-Agent, then verified with a magic-byte check, an `%%EOF` trailer check, and `pypdf` (page count, encryption flag, first-page text). Nothing was uploaded, and no paywall, password or login was bypassed.

## 2. Downloaded files

| # | Local path | Pages | Bytes | Source |
| --- | --- | --- | --- | --- |
| 1 | `content-inbox/official/ipho/2019-Th1-Th3-Questions.pdf` | 14 | 2,136,527 | IPhO 2019 (Israel) — theory questions Th1–Th3 |
| 2 | `content-inbox/official/ipho/2019-Th1-Th3-Solutions.pdf` | 12 | 2,506,259 | IPhO 2019 (Israel) — theory solutions Th1–Th3 |
| 3 | `content-inbox/official/ipho/2019-Exp1-Exp2-Questions.pdf` | 17 | 5,807,864 | IPhO 2019 (Israel) — experimental questions Exp1–Exp2 |
| 4 | `content-inbox/official/icho/2023-volume5-icho-51-55.pdf` | 371 | 17,754,572 | IChO Vol. 5, 51st–55th IChO (2019–2023) |
| 5 | `content-inbox/official/icho/2018-volume4-icho-46-50.pdf` | 338 | 10,615,334 | IChO Vol. 4, 46th–50th IChO (2014–2018) |
| 6 | `content-inbox/official/icho/2019-preparatory-problems.pdf` | 200 | 7,876,457 | 51st IChO Preparatory Problems 2019 |
| 7 | `content-inbox/official/ioaa/2025-theory-questions.pdf` | 18 | 3,259,079 | 18th IOAA 2025 — theory examination |
| 8 | `content-inbox/official/ioaa/2025-theory-solutions.pdf` | 59 | 9,598,085 | 18th IOAA 2025 — theory solutions |
| 9 | `content-inbox/official/ioaa/2024-theory-marking-scheme.pdf` | 9 | 156,918 | 17th IOAA 2024 — theory marking scheme |
| 10 | `content-inbox/official/ieo/2026-mcq-with-solutions.pdf` | 14 | 403,461 | IEO 2026 — Economics & Finance MCQ + solutions |
| 11 | `content-inbox/official/ieo/2026-economics-finance-oq-tasks.pdf` | 5 | 260,338 | IEO 2026 — Economics & Finance open questions |
| 12 | `content-inbox/official/ieo/2026-economics-finance-oq-solutions.pdf` | 32 | 1,338,316 | IEO 2026 — OQ solutions + marking schemes |
| 13 | `content-inbox/official/ioi/2024-day1-nile.pdf` | 3 | 125,763 | IOI 2024 — Nile (official English statement) |
| 14 | `content-inbox/official/ioi/2024-day1-message.pdf` | 5 | 155,571 | IOI 2024 — Message (official English statement) |
| 15 | `content-inbox/official/ioi/2024-day1-tree.pdf` | 4 | 190,414 | IOI 2024 — Tree (official English statement) |

## 3. Source-by-source inventory

### 3.1 IPhO — `https://www.ipho-new.org/documentations/`

**Available**
- *Past IPhO Problems and Solutions*: one entry per year from 1967 to 2024 (years with no olympiad: 1973, 1978, 1980; 2020 postponed/online).
- *Minutes*: PDFs for 1998–2019, 2021, 2022 (+2022 extraordinary), 2023, 2024, 2025, 2026.
- *Statistics*: participation table PDF.
- Site footer: “© Copyrights 2019. IPhO. All Rights Reserved.” No open licence is stated anywhere on the page.

**Gap found (important)**
- The rows for **2020, 2021, 2022, 2023, 2024** in the problems list are rendered as a bare “Download” label **with no hyperlink**. The most recent problem set that is actually downloadable from the archive is **IPhO 2019 (Israel)**. The 2024/2025 minutes are linked, but minutes are not papers.

**Delivery format**
- `/download/<id>/` serves **ZIP bundles**, not single PDFs. `IPhO2019-Problems-and-Solutions.zip` is 17,263,199 B and contains six PDFs: theory questions / theory presentations / theory solutions / experimental questions / experimental presentations / experimental solutions. Earlier years are similarly bundled (2018: `IPhO2018-Portugal.zip`, 2017: `IPhO2017-Indonesia.zip`, ~15–30 MB each).

**Downloaded (3 of the 6 PDFs in the 2019 bundle, to stay inside the 3-file cap)**
- Theory questions, theory solutions, experimental questions — see table §2. The theory presentations and the experimental solutions/presentations remain available for a second batch.

**Robots**: all paths allowed except `/physics/wp-admin/`.

### 3.2 IChO — `https://icho.sk/preparatory-problems/` and `https://icho.sk/competition-problems/`

**Available — preparatory problems**
- PDFs only for **2001–2019**, in four “series” (2001–2005, 2006–2010, 2011–2015, 2016–2019), each with a preface. No preparatory-problem PDF for 2020 or later.

**Available — competition problems**
- Five printed-volume PDFs, problems **with solutions**, edited by A. Sirota (IChO International Information Centre, Bratislava):
  - Vol. 1, 1st–20th IChO (1968–1988), 405 pp.
  - Vol. 2, 21st–40th IChO (1989–2008), pp. 406–1139.
  - Vol. 3, 41st–45th IChO (2009–2013), pp. 1140–1424.
  - Vol. 4, 46th–50th IChO (2014–2018), pp. 1425–1759.
  - Vol. 5, 51st–55th IChO (2019–2023), pp. 1761–2109 (371-page PDF), NIVAM 2026 — **the newest material on the site**.

**Downloaded**: Vol. 5, Vol. 4, Preparatory Problems 2019 (3 files).

**Licence**: none stated on either page; site footer “© 2026 International Information Centre of the International Chemistry Olympiads (IChO IIC)”. The volumes carry publisher/imprint pages but no reuse licence.

**Robots**: only `/wp-admin/` disallowed.

### 3.3 IOAA — `https://ioaastrophysics.org/resources/problems-from-past-ioaa`

**Available — the richest archive of the seven**
- Complete paper archive **2007 → 2026**, organised by olympiad year, with separate PDFs for theory, data analysis, observation (day/night/planetarium/telescope), team competition, answer sheets, solutions and marking schemes. 2026 (19th, Hanoi) papers are already published; 2025 and 2024 are complete sets with solutions; 2023–2007 are progressively sparser (e.g. 2007–2012 are problem-only for several rounds).
- Extras linked from the same page: the **IOAA Problem Book** (topic-organised LaTeX, GitHub `ioanazelko/ioaa-problem-book`, PDF via `cdn.ioaastrophysics.org`), the **Junior IOAA Problem Book 2022–2025**, and the external *Hipparchus* bank.

**Downloaded**: 2025 theory questions (18 pp), 2025 theory solutions (59 pp), 2024 theory marking scheme (9 pp, general grading rules). Note: 2025 has no separate theory marking scheme in the archive; the 2024 scheme was taken as the grading-rules reference.

**Licence**: no licence statement on the page. `robots.txt` carries a Cloudflare Content-Signal header — `search=yes, ai-train=no, use=reference` — i.e. crawling for search/reference is permitted, AI **training** is reserved. Treat the papers themselves as all-rights-reserved and cite the IOAA.

### 3.4 IESO — `https://www.igeoscied.org/activities/ieso-2/past-ieso-exams/` — **BLOCKED**

- HTTPS to `www.igeoscied.org` fails at the TLS handshake from this environment: `ECONNRESET` (“Client network socket disconnected before secure TLS connection was established”), reproducibly for `/`, for the exams path, with TLS 1.2 forced and with IPv4 forced. The page-fetch tool returns the same transport error.
- Plain HTTP does not help: `http://www.igeoscied.org/` and the exams path return a Google **404** page, and `http://igeoscied.org/...` (no `www`) does not resolve.
- `robots.txt` could not be retrieved (same TLS reset), so no robots decision could be recorded.
- This is a **network-level block, not a login, paywall or password**. Nothing was downloaded and no workaround (proxy, cache, mirror) was attempted.

**Next step**: retry from a different network / a normal browser, or ask the user to save the IESO PDFs manually into `content-inbox/official/ieso/`. IESO is the only source with a dedicated site folder (`olimpiade-kebumian`) and no papers yet.

### 3.5 IEO — `https://ieo-official.org/prepare`

**Available**
- Syllabus PDF (`files.ieo-official.org/IEO_Syllabus.pdf`, approved 31/12/2025) and an executive summary.
- “Previous years tasks” tabs for **2018–2026**, split into *Economics & Finance* (MCQ tasks, MCQ with solutions, open questions, open questions with solutions) and *Business Case*.
- 2026 set is public: MCQ tasks (0.38 MB), MCQ with solutions (0.38 MB), OQ tasks (0.25 MB), OQ solutions (1.28 MB, 32 pp. incl. per-question marking schemes), Business Case (3.13 MB).

**Limitation found**
- Only the **2026** tab is present in the server-rendered HTML. The 2018–2025 tabs are rendered client-side (Laravel Livewire); the static page contains no links for earlier years, and plausible `files.ieo-official.org/2025/...` URL patterns return 404 (and the directory itself is 403). Earlier years need a JS-capable browser session.

**Downloaded**: 2026 MCQ-with-solutions, 2026 OQ tasks, 2026 OQ solutions (3 files).

**Licence**: no licence statement on the page; site “© 2026 International Economics Olympiad”.

### 3.6 IOI — `https://stats.ioinformatics.org/tasks/` and `https://ioi.te.lv/contest/prev.shtml`

**Available**
- `stats.ioinformatics.org/tasks/` — task index **1989–2026** (six tasks per year, max score, average score, number of full solutions). The per-task pages are HTML statistics pages; for 2025/2026 they carry no statement PDF link.
- `ioi.te.lv/contest/prev.shtml` — contest index **1989–2024**, each linking to a contest page with per-task **official English statements (PDF)**, translations in 50+ languages, **editorials (PDF)**, attachments and test data (ZIP). 2024 (Alexandria) is the newest, with Day 0 practice tasks + Day 1 + Day 2.

**Licence — inconsistency to note**
- The IOI 2024 contest page states: “All IOI2024 tasks are published under the **Creative Commons Attribution (CC-BY)** License” and links a `LICENSE` file.
- The linked `https://ioi.te.lv/locations/ioi24/contest/LICENSE` file is, verbatim, the **CC0 1.0 Universal** deed — not CC-BY.
- Recorded in the manifest as “CC-BY (stated on IOI 2024 contest page)”. Both CC0 and CC-BY permit reuse with attribution; CC0 is the more permissive of the two, so the practical risk is low, but the discrepancy should be flagged to whoever publishes derived content.

**Downloaded**: 2024 Day 1 statements for Nile, Message, Tree (3 files). Editorials and Day 2 are available for a second batch.

**Robots**: `stats.ioinformatics.org` disallows `/search`, `/results`, `/people/*`, `/delegations` etc. — `/tasks` is allowed; `ioi.te.lv` has no `robots.txt` (404).

### 3.7 IBO — `https://www.ibo-info.org/en/info/papers.html` — **INVENTORY ONLY**

- Public archive covers **1990–2024**. Files from the **past 2 years are in a black-out period** (so 2025 and 2026 are absent).
- The page states explicitly: “**most papers are password protected** to prevent automated indexing. Please contact the coordinator of your National Biology Olympiad to obtain the password.” No password was requested, guessed or bypassed; **nothing was downloaded**.
- What is visible per year (file names + sizes), newest first:
  - **2024 Kazakhstan** — 6 files: Theory A (27.0 MB), Theory B (34.7 MB), Practical 1 Animal anatomy & physiology (3.0 MB), Practical 2 Biochemistry (5.0 MB), Practical 3 Molecular biology (2.0 MB), Practical 4 Bioinformatics (650.6 KB).
  - **2023 UAE** — 6 files: Theory 1 (7.1 MB), Theory 2 (7.8 MB), Practicals 1–4 (1.2–2.9 MB).
  - **2022 Armenia** — 6 files, each “+ answer key”: Theory 1 (13.4 MB), Theory 2 (17.8 MB), Practicals 1–4 (1.6–4.5 MB).
  - **2021 Portugal (IBO Challenge II)** — 4 files incl. two answer keys.
  - **2020 Japan (IBO Challenge I)** — 8 files incl. answer keys and an allocation-point sheet.
  - **2019 Hungary** — 4 files incl. combined answer keys; **2018 Iran** — 7; **2017 UK** — 10 (exam + solutions pairs); … down to **1990 Czech Republic** — 2.
- **Licence**: none stated. Access is gated by a national-coordinator password, so distribution terms must be confirmed with the IBO Office / national coordinator before any reuse.

## 4. Licence statements found

| Source | Statement on page | Practical reading |
| --- | --- | --- |
| IPhO | “© Copyrights 2019. IPhO. All Rights Reserved.” | All rights reserved; cite and link, do not republish wholesale. |
| IChO | None; “© 2026 IChO IIC” footer, NIVAM imprint in Vol. 5 | All rights reserved; permission needed for verbatim reuse. |
| IOAA | None on page; `robots.txt` `ai-train=no, use=reference` | Reference/quotation OK; not a content licence; no AI-training use. |
| IESO | Not retrievable (site unreachable) | Unknown. |
| IEO | None; “© 2026 International Economics Olympiad” | All rights reserved. |
| IOI | “CC-BY” in page text, but the linked LICENSE is **CC0 1.0** | Reusable with attribution; discrepancy to flag. |
| IBO | None; password-gated archive | Terms unknown; ask IBO/national coordinator. |

**Caution for conversion work**: only IOI (CC0/CC-BY) is clearly open. The other archives are publicly *readable* but not openly *licensed*. When building `src/data/papers`, prefer (a) attributed, paraphrased/adapted statements rather than full verbatim reproductions, (b) keeping the official source URL and year visible on each paper, and (c) prioritising IOI/IOAA material if strict licensing is required.

## 5. Blocked / limited summary

| Source | Status | Reason | Action |
| --- | --- | --- | --- |
| IESO | Blocked | TLS handshake reset (`ECONNRESET`) on 443; HTTP returns 404 | Retry from another network or manual download |
| IBO | Gated | Password-protected PDFs, 2-year black-out (2025–2026 absent) | Inventory only; request password via national coordinator |
| IPhO | Partial | 2020–2024 problem rows have no hyperlink | Use 2019; fetch 2024/2025 from host sites later |
| IEO | Partial | Only 2026 tab server-rendered; earlier years need JS | Browser session needed for 2018–2025 |
| IOI | Partial | `stats` task pages have no PDFs for 2025–2026 | Use `ioi.te.lv` 2024; host sites for 2025+ |
| IChO | Partial | Prep problems stop at 2019; competition volumes stop at 2023 | Vol. 5 is the newest available |

## 6. Recommended first 3 conversions

Chosen for: complete official answer keys, manageable size, clean English, and a direct match to an existing olympiad folder in `src/data/papers/`.

**1. IOAA 2025 Theory → `src/data/papers/olimpiade-astro/sma/`**
- `content-inbox/official/ioaa/2025-theory-questions.pdf` (18 pp, 3.11 MB)
- `content-inbox/official/ioaa/2025-theory-solutions.pdf` (59 pp, 9.15 MB)
- `content-inbox/official/ioaa/2024-theory-marking-scheme.pdf` (9 pp, 0.15 MB — grading rules to convert into a scoring rubric)
- Why first: the only source where the paper, the official solutions and a marking scheme are all present and recent; 5 problems with explicit `[N marks]` headers map cleanly onto a scored practice set.

**2. IPhO 2019 Theory Th1–Th3 → `src/data/papers/olimpiade-fis/sma/`**
- `content-inbox/official/ipho/2019-Th1-Th3-Questions.pdf` (14 pp, 2.04 MB)
- `content-inbox/official/ipho/2019-Th1-Th3-Solutions.pdf` (12 pp, 2.39 MB)
- Why second: three self-contained problems (zero-length springs, and two further Th tasks) with part-by-part official solutions and point allocations; the experimental set (`2019-Exp1-Exp2-Questions.pdf`, 17 pp) can follow as a separate practical paper.

**3. IEO 2026 Economics & Finance Open Questions → `src/data/papers/olimpiade-eko/sma/`**
- `content-inbox/official/ieo/2026-economics-finance-oq-tasks.pdf` (5 pp, 0.25 MB)
- `content-inbox/official/ieo/2026-economics-finance-oq-solutions.pdf` (32 pp, 1.28 MB — includes per-question marking schemes)
- Why third: smallest, cleanest conversion in the batch (5 open questions, 30 raw points each, official marking scheme per question), and `olimpiade-eko` currently only has simulation sets. The 14-page MCQ set (`2026-mcq-with-solutions.pdf`) can ship as a companion quiz.

**Follow-ups (batch 2 candidates)**
- IChO Vol. 5 → `olimpiade-kim`: 371 pp covering 2019–2023; needs chapter-by-chapter extraction, highest content yield of the batch.
- IOI 2024 editorials + Day 2 statements → `olimpiade-inf` (CC0, safest licence).
- IOAA 2025 data-analysis and observation rounds → `olimpiade-astro`.
- IESO (once reachable) → `olimpiade-kebumian`, currently empty of official papers.
- IPhO experimental solutions/presentations from the same 2019 bundle.

## 7. Reproducing this batch

Scratch tooling lives beside the downloads (gitignored, not part of the app):
- `content-inbox/official/_tools/fetchpage.mjs` — page fetch
- `content-inbox/official/_tools/download.mjs` — sequential downloader with magic-byte gate
- `content-inbox/official/_tools/batch1-jobs.json` — the 15 download jobs
- `content-inbox/official/_tools/validate.py` — magic bytes, `%%EOF`, page count, encryption check
- `content-inbox/official/_tools/build-manifest.mjs` — merges validation output into `manifest.json`

No changes were made to `src/data`, components, tests, `package.json` or `firestore.rules`; nothing was committed or pushed.
