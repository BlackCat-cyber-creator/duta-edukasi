# Content Source Registry — Olympiad Expansion

Status: draft for owner review · Last updated: 2026-12-10

This registry records where olympiad material comes from and what may be done with it.
It exists so that expansion never loses attribution or silently republishes material
under the wrong license.

## Policy statuses

| Status | Meaning |
| :--- | :--- |
| `redistribute` | License explicitly allows redistribution with attribution. |
| `adapt-with-license` | Redistribution/adaptation allowed under Attribution or Attribution-NonCommercial-ShareAlike; keep the license, credit and share-alike terms. |
| `link-only` | No clear redistribution permission. Index and link to the official archive; do not copy problems. |
| `permission-needed` | Copyrighted by the organizer. Ask for written permission before republishing a full paper; until then link-only. |
| `public-domain` | Government/open-data material free of copyright restrictions (e.g. NASA, NOAA, USGS). |

## Indonesian national sources

| Source | Material | Status | Attribution line |
| :--- | :--- | :--- | :--- |
| OSN / KSN (Kemendikdasmen) | OSN-K, OSN-P and final papers: Matematika, IPA, Fisika, Kimia, Biologi, Informatika, Astronomi, Kebumian, Ekonomi, IPS | `permission-needed` (existing archive uses educational attribution) | OSN-K (Olimpiade Sains Nasional tingkat Kabupaten/Kota) |
| KSM (Kemenag) | Kompetisi Sains Madrasah MA/MTs: Matematika, Fisika, Kimia, Biologi | `permission-needed` | Kementerian Agama RI — Kompetisi Sains Madrasah (KSM) |
| OSN SD / SMP IPA | Integrated science papers | `permission-needed` | OSN-K / OSN-P |
| SMA IBC entrance tests | School entrance papers already in the archive | `permission-needed` | SMA Kristen Immanuel Bilingual Class (SMA IBC) |

The existing paper bank already attributes these organizers and states that the
material is loaded as educational practice. That is a conscious decision by the owner,
not an open license. If the platform is ever monetized, revisit every `permission-needed`
entry.

## International olympiad sources

| Source | Archive | Material | Status |
| :--- | :--- | :--- | :--- |
| IPhO | https://www.ipho-new.org/documentations/ | Physics theory and experimental problems, 1967–present | `permission-needed` / check per year |
| IChO | https://icho.sk/preparatory-problems/ ; https://icho.sk/competition-problems/ | Preparatory and competition problems | `adapt-with-license` per document (e.g. IChO 2024 prep is CC BY-NC-SA 4.0; older IUVENTA editions allow teaching copies with attribution) |
| IBO | https://www.ibo-info.org/en/info/papers.html | Biology theory and practical papers (2-year blackout, password protected) | `adapt-with-license` — CC BY-NC-SA 4.0 |
| IOI | https://stats.ioinformatics.org/tasks/ ; https://github.com/ioi/task-archive | Informatics tasks, tests and solutions | varies by year; recent tasks e.g. IOI 2025 are CC-BY |
| IOAA | https://ioaastrophysics.org/resources/problems-from-past-ioaa | Astronomy theory, data analysis and observation | third-party rights; no project-wide open license; commercial use not permitted → `link-only` unless permission |
| IESO | https://www.igeoscied.org/activities/ieso-2/past-ieso-exams/ | Earth science written and practical exams | check per paper; assume `link-only` until verified |
| IEO | https://ieo-official.org/prepare | Economics, finance and business case tasks | all rights reserved → `permission-needed` or `link-only` |
| CEMC (Waterloo) | Already used in the bank | Gauss, Pascal, Cayley, Fermat, Euclid, BCC | existing per-paper attribution |
| Bebras / BCC | Already used | Computational thinking | existing per-paper attribution |

## Open data sources

| Source | Material | Status |
| :--- | :--- | :--- |
| NASA Goddard / NASA Earth Observatory | Sunspot cycles, magnetic pole drift, earth/space imagery | `public-domain` (NASA data), adaptation credited |
| NOAA / USGS | Climate, geology, oceanography datasets | `public-domain` (US government work) |
| ESA / ESO | Astronomy images and data | check per item (often CC BY 4.0 or CC BY-SA) |

## Original curated material

The safest way to scale in every direction is original problem sets written by the
Duta e-dukasi academic team, modeled on an official syllabus (not copied from a
specific paper). Mark them:

```js
source: {
  org: 'Tim Akademik Duta e-dukasi',
  file: 'original-curated-<batch>',
  license: 'Hak cipta materi kurasi asli Duta e-dukasi'
}
```

Every original item still needs a blind solve, a rubric and a worked solution.

## Required metadata per imported paper

```js
source: {
  org: '',        // organizer
  file: '',       // exact archive file or URL
  license: '',    // status + license name
  url: ''         // official archive page (optional but preferred)
}
```

Also record the competition, round, year and language exactly as published.

## First expansion batch (proposed)

| Priority | Subject | Papers | Reason |
| :---: | :--- | :---: | :--- |
| 1 | Fisika | 2 | Only 3 olympiad physics papers. |
| 1 | Kimia | 2 | Only 4 olympiad chemistry papers. |
| 1 | Biologi | 2 | Only 2 olympiad biology papers. |
| 1 | Informatika | 2 | Only 3 olympiad informatics papers. |
| 1 | Astronomi | 1 | Only 1 olympiad astronomy paper. |
| 1 | Kebumian | 1 | Only 1 olympiad earth-science paper. |
| 1 | Ekonomi | 1 | Only 1 olympiad economics paper. |
| 2 | OSN IPA SD/SMP | 2 | Integrated science is the gateway for younger students. |
| 2 | KSM MA/MTs | 2 | National madrasah audience. |

Target: 12 new science papers (~250–350 items) in the first batch, each with full
solutions and rubrics.

## Duplicate gate

Before a paper is registered:

1. Normalize prompt text (lowercase, punctuation removed).
2. Compare 5-word shingles (Jaccard ≥ 0.55 = review).
3. Whitelist only intentional overlaps: AMC 10/12 same year, adjacent-grade SASMO/
   Gauss/Kangaroo sets, and shared boilerplate instructions.
4. Any remaining match is either rewritten or dropped, with a note in the paper file's top `/** ... */` JSDoc header comment (**NEVER** in the student-facing `instructions` field).

## Attribution display

Every paper detail page already has a Source & License box. Imported material must
also appear in:

- `api/_catalog.json` and `public/ai-catalog.json` metadata,
- `llms-full.txt` / `.md` twins,
- the dataset export (`datasets/paket-soal-index.json`),
- the Markdown front matter of its `.md` twin.
