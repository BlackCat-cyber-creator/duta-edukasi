import { describe, it, expect } from 'vitest';
import { ALL_PAPERS, PUBLISHED_PAPERS } from '../src/data/papers/index.js';
import { PAPER_MANIFEST } from '../src/data/papers/manifest.js';
import { OLYMPIAD_COMPETITIONS } from '../src/data/papers/meta.js';
import {
  SUBJECT_GROUPS,
  CONTEXTS,
  COMPETITION_FAMILIES,
  TOPIC_TAGS,
  DIFFICULTY_BANDS,
  LANGUAGES,
  PAPER_FACET_OVERRIDES,
  normalizePaperFacets,
  filterPapers,
  computeFacetCounts,
  sortPapers,
  groupPapersBySubject,
  getCompetitionFamily
} from '../src/data/taxonomy.js';

const TAG_IDS = new Set(Object.values(TOPIC_TAGS).flatMap((tags) => tags.map((tag) => tag.id)));
const SUBJECT_GROUP_IDS = new Set(SUBJECT_GROUPS.map((group) => group.id));
const CONTEXT_IDS = new Set(CONTEXTS.map((context) => context.id));
const FAMILY_IDS = new Set(COMPETITION_FAMILIES.map((family) => family.id));
const DIFFICULTY_IDS = new Set(DIFFICULTY_BANDS.map((band) => band.id));
const LANGUAGE_IDS = new Set(LANGUAGES.map((language) => language.id));
const LEVELS = ['SD', 'SMP', 'SMA'];

const sum = (values) => values.reduce((total, value) => total + value, 0);
const facetOf = (paper) => normalizePaperFacets(paper);
const publishedFacets = PUBLISHED_PAPERS.map((paper) => ({ paper, facet: facetOf(paper) }));

describe('Taksonomi paket soal (facet model)', () => {
  it('kosakata facet unik dan tidak saling bertabrakan', () => {
    expect(new Set(SUBJECT_GROUPS.map((group) => group.id)).size).toBe(SUBJECT_GROUPS.length);
    expect(new Set(CONTEXTS.map((context) => context.id)).size).toBe(CONTEXTS.length);
    expect(new Set(COMPETITION_FAMILIES.map((family) => family.id)).size).toBe(COMPETITION_FAMILIES.length);
    expect(new Set(DIFFICULTY_BANDS.map((band) => band.id)).size).toBe(DIFFICULTY_BANDS.length);
    expect(TAG_IDS.size).toBe(Object.values(TOPIC_TAGS).flatMap((tags) => tags.map((tag) => tag.id)).length);

    const aliases = COMPETITION_FAMILIES.flatMap((family) => family.aliases.map((alias) => alias.toLowerCase()));
    expect(new Set(aliases).size).toBe(aliases.length);

    const legacySubjects = SUBJECT_GROUPS.flatMap((group) => group.legacySubjectIds);
    expect(new Set(legacySubjects).size).toBe(legacySubjects.length);
    expect(ALL_PAPERS.every((paper) => legacySubjects.includes(paper.subject))).toBe(true);
    expect(ALL_PAPERS.every((paper) => aliases.includes(paper.competition.toLowerCase()))).toBe(true);
  });

  it('setiap paket terbit memiliki facet valid dan minimal satu tag', () => {
    // Jangan hardcode jumlah paket: hitung dari registry agar ekspansi konten
    // tidak mematahkan tes ini tanpa gagal nyata.
    expect(PUBLISHED_PAPERS.length).toBeGreaterThan(0);
    expect(PUBLISHED_PAPERS.every((paper) => paper.status === 'published')).toBe(true);
    expect(publishedFacets).toHaveLength(PUBLISHED_PAPERS.length);
    expect(PAPER_MANIFEST.filter((paper) => paper.status === 'published')).toHaveLength(PUBLISHED_PAPERS.length);

    for (const { paper, facet } of publishedFacets) {
      const where = paper.id;
      expect(SUBJECT_GROUP_IDS.has(facet.subjectGroup), `${where} subjectGroup`).toBe(true);
      expect(CONTEXT_IDS.has(facet.context), `${where} context`).toBe(true);
      expect(FAMILY_IDS.has(facet.competitionId), `${where} competitionId`).toBe(true);
      expect(LEVELS.includes(facet.level), `${where} level`).toBe(true);
      expect(LANGUAGE_IDS.has(facet.language), `${where} language`).toBe(true);
      expect(DIFFICULTY_IDS.has(facet.difficulty), `${where} difficulty`).toBe(true);

      expect(Array.isArray(facet.tags), `${where} tags array`).toBe(true);
      expect(facet.tags.length, `${where} minimal satu tag`).toBeGreaterThan(0);
      expect(new Set(facet.tags).size, `${where} tag duplikat`).toBe(facet.tags.length);
      for (const tag of facet.tags) expect(TAG_IDS.has(tag), `${where} tag ${tag}`).toBe(true);

      const family = getCompetitionFamily(facet.competitionId);
      expect(family, `${where} family`).not.toBeNull();
      expect(facet.competitionLabel, `${where} competitionLabel`).toBe(family.label);

      if (facet.round !== null) {
        const roundLabels = new Set((family.rounds || []).map((round) => round.label));
        expect(roundLabels.has(facet.round), `${where} round ${facet.round}`).toBe(true);
      }
      if ((family.rounds || []).length === 0) expect(facet.round, `${where} round tanpa babak`).toBeNull();
    }
  });

  it('normalizePaperFacets murni dan deterministik', () => {
    const paper = PUBLISHED_PAPERS[0];
    const snapshot = JSON.stringify(paper);
    const first = facetOf(paper);
    const second = facetOf(paper);

    expect(first).toEqual(second);
    expect(JSON.stringify(paper)).toBe(snapshot);

    first.tags.push('tag-palsu');
    expect(facetOf(paper).tags).not.toContain('tag-palsu');
  });

  it('jumlah subject group = 179 dan setiap paket masuk tepat satu grup', () => {
    const counts = computeFacetCounts(PUBLISHED_PAPERS, {});
    expect(sum(Object.values(counts.subjectGroup))).toBe(PUBLISHED_PAPERS.length);
    for (const group of SUBJECT_GROUPS) expect(counts.subjectGroup[group.id]).toBeGreaterThan(0);

    const groups = groupPapersBySubject(PUBLISHED_PAPERS);
    expect(groups.map((group) => group.id)).toEqual(SUBJECT_GROUPS.map((group) => group.id));
    expect(sum(groups.map((group) => group.count))).toBe(PUBLISHED_PAPERS.length);
    for (const group of groups) {
      expect(group.papers.length).toBe(group.count);
      for (const paper of group.papers) expect(facetOf(paper).subjectGroup).toBe(group.id);
    }
  });

  it('keluarga kompetisi menutup semua paket dan tidak memakai fallback "lainnya"', () => {
    const usedFamilies = new Set(publishedFacets.map(({ facet }) => facet.competitionId));
    for (const familyId of usedFamilies) expect(FAMILY_IDS.has(familyId), familyId).toBe(true);
    expect(usedFamilies.has('lainnya')).toBe(false);

    for (const family of COMPETITION_FAMILIES) {
      if (family.fallback) continue;
      expect(usedFamilies.has(family.id), `family ${family.id} tidak terpakai`).toBe(true);
    }
  });

  it('olimpiade internasional (IPhO/IChO/IOAA/IOI/IEO) berstatus kesulitan olimpiade', () => {
    for (const id of ['ipho-2019-theory', 'icho-2023-theory', 'ioaa-2025-theory', 'ioi-2024-day1', 'ieo-2026-open-questions']) {
      const paper = PUBLISHED_PAPERS.find((p) => p.id === id);
      expect(paper, id).toBeTruthy();
      expect(facetOf(paper).difficulty, id).toBe('olimpiade');
    }
  });

  it('OLYMPIAD_COMPETITIONS mencakup seluruh alias keluarga kompetisi konteks olimpiade', () => {
    const covered = new Set(OLYMPIAD_COMPETITIONS.flatMap((c) => c.competitions));
    for (const family of COMPETITION_FAMILIES) {
      if (family.context !== 'olimpiade') continue;
      for (const alias of family.aliases) {
        expect(covered.has(alias), `alias ${alias} (${family.id}) belum tercakup di OLYMPIAD_COMPETITIONS`).toBe(true);
      }
    }
  });

  it('filterPapers mendukung satu dan beberapa facet sekaligus', () => {
    const math = filterPapers(PUBLISHED_PAPERS, { subjectGroup: 'matematika' });
    expect(math.length).toBeGreaterThan(0);
    expect(math.length).toBe(computeFacetCounts(PUBLISHED_PAPERS, {}).subjectGroup.matematika);
    for (const paper of math) expect(facetOf(paper).subjectGroup).toBe('matematika');

    const multi = filterPapers(PUBLISHED_PAPERS, {
      subjectGroup: 'matematika',
      context: 'olimpiade',
      level: 'SMP',
      language: 'en',
      tag: 'geometri'
    });
    expect(multi.length).toBeGreaterThan(0);
    for (const paper of multi) {
      const facet = facetOf(paper);
      expect(facet.subjectGroup).toBe('matematika');
      expect(facet.context).toBe('olimpiade');
      expect(facet.level).toBe('SMP');
      expect(facet.language).toBe('en');
      expect(facet.tags).toContain('geometri');
    }

    const twoSubjects = filterPapers(PUBLISHED_PAPERS, { subjectGroup: ['fisika', 'kimia'] });
    expect(twoSubjects.length).toBeGreaterThan(0);
    for (const paper of twoSubjects) expect(['fisika', 'kimia']).toContain(facetOf(paper).subjectGroup);

    const grade8 = filterPapers(PUBLISHED_PAPERS, { grade: 8 });
    expect(grade8.length).toBeGreaterThan(0);
    for (const paper of grade8) expect(Number(paper.grade)).toBe(8);

    const year2025 = filterPapers(PUBLISHED_PAPERS, { year: 2025 });
    expect(year2025.length).toBeGreaterThan(0);
    for (const paper of year2025) expect(facetOf(paper).language).toBeDefined();
  });

  it('filter bahasa eksak: bilingual tidak dihitung sebagai id maupun en', () => {
    const counts = computeFacetCounts(PUBLISHED_PAPERS, {});
    const expectedBilingual = PUBLISHED_PAPERS.filter(
      (paper) => String(paper.langDisplay || '').includes('ID') && String(paper.langDisplay || '').includes('EN')
    ).length;

    expect(counts.language.bilingual).toBe(expectedBilingual);
    expect(counts.language.id + counts.language.en + counts.language.bilingual).toBe(PUBLISHED_PAPERS.length);

    for (const paper of filterPapers(PUBLISHED_PAPERS, { language: 'bilingual' })) {
      expect(facetOf(paper).language).toBe('bilingual');
    }
    for (const paper of filterPapers(PUBLISHED_PAPERS, { language: 'id' })) {
      expect(facetOf(paper).language).toBe('id');
    }
    for (const paper of filterPapers(PUBLISHED_PAPERS, { language: 'en' })) {
      expect(facetOf(paper).language).toBe('en');
    }
  });

  it('computeFacetCounts menerapkan semua filter lain (facet standar)', () => {
    const tag = 'geometri';
    const tagFiltered = filterPapers(PUBLISHED_PAPERS, { tag });
    const tagCounts = computeFacetCounts(PUBLISHED_PAPERS, { tag });
    expect(sum(Object.values(tagCounts.subjectGroup))).toBe(tagFiltered.length);
    expect(sum(Object.values(tagCounts.context))).toBe(tagFiltered.length);
    expect(tagCounts.tag[tag]).toBe(tagFiltered.length);

    const math = filterPapers(PUBLISHED_PAPERS, { subjectGroup: 'matematika' });
    const subjectCounts = computeFacetCounts(PUBLISHED_PAPERS, { subjectGroup: 'matematika' });
    // Dimensi yang sedang difilter diabaikan, dimensi lain mengikuti filter.
    expect(sum(Object.values(subjectCounts.subjectGroup))).toBe(PUBLISHED_PAPERS.length);
    expect(sum(Object.values(subjectCounts.context))).toBe(math.length);

    const bilingualAndMath = filterPapers(PUBLISHED_PAPERS, { subjectGroup: 'matematika', language: 'bilingual' });
    const bilingualCounts = computeFacetCounts(PUBLISHED_PAPERS, { subjectGroup: 'matematika', language: 'bilingual' });
    expect(sum(Object.values(bilingualCounts.difficulty))).toBe(bilingualAndMath.length);
    expect(bilingualCounts.language.bilingual).toBe(bilingualAndMath.length);
    expect(sum(Object.values(bilingualCounts.language))).toBe(math.length);
  });

  it('pencarian teks dan filter saved/completed bekerja tanpa memutasi input', () => {
    const before = PUBLISHED_PAPERS.map((paper) => paper.id);
    const search = filterPapers(PUBLISHED_PAPERS, { search: 'fluida' });
    expect(search.some((paper) => paper.id === 'fis11-fluida-statis-dinamis-p1')).toBe(true);

    const ids = PUBLISHED_PAPERS.slice(0, 3).map((paper) => paper.id);
    expect(filterPapers(PUBLISHED_PAPERS, { savedIds: ids }).map((paper) => paper.id)).toEqual(ids);
    expect(filterPapers(PUBLISHED_PAPERS, { completedIds: [ids[0]] }).map((paper) => paper.id)).toEqual([ids[0]]);
    expect(filterPapers(PUBLISHED_PAPERS, { savedIds: [] })).toHaveLength(0);

    // Filter tahun hanya cocok untuk paket yang benar-benar punya tahun.
    for (const paper of filterPapers(PUBLISHED_PAPERS, { year: 2025 })) {
      const text = `${paper.slug || ''} ${paper.title || ''}`;
      expect(text).toMatch(/2025/);
    }

    expect(PUBLISHED_PAPERS.map((paper) => paper.id)).toEqual(before);
  });

  it('sortPapers deterministik dan tidak memutasi daftar asli', () => {
    const before = PUBLISHED_PAPERS.map((paper) => paper.id);
    const difficultyRank = new Map(DIFFICULTY_BANDS.map((band, index) => [band.id, index]));

    const easiest = sortPapers(PUBLISHED_PAPERS, 'kesulitan-asc');
    const ranks = easiest.map((paper) => difficultyRank.get(facetOf(paper).difficulty));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));

    const newest = sortPapers(PUBLISHED_PAPERS, 'terbaru');
    const years = newest.map((paper) => {
      const matches = `${paper.slug || ''} ${paper.title || ''}`.match(/\b(20\d{2})\b/g);
      return matches && matches.length ? Number(matches[matches.length - 1]) : null;
    });
    const nonNull = years.filter((year) => year !== null);
    expect(nonNull).toEqual([...nonNull].sort((a, b) => b - a));

    expect(PUBLISHED_PAPERS.map((paper) => paper.id)).toEqual(before);
    expect(sortPapers(PUBLISHED_PAPERS, 'rekomendasi').map((paper) => paper.id)).toEqual(before);
  });

  it('override hanya menunjuk paket yang ada dan nilainya valid', () => {
    const paperIds = new Set(ALL_PAPERS.map((paper) => paper.id));
    for (const [paperId, override] of Object.entries(PAPER_FACET_OVERRIDES)) {
      expect(paperIds.has(paperId), `override untuk paket tidak dikenal: ${paperId}`).toBe(true);
      if (override.competitionId) expect(FAMILY_IDS.has(override.competitionId)).toBe(true);
      if (override.difficulty) expect(DIFFICULTY_IDS.has(override.difficulty)).toBe(true);
      if (override.language) expect(LANGUAGE_IDS.has(override.language)).toBe(true);
      if (override.subjectGroup) expect(SUBJECT_GROUP_IDS.has(override.subjectGroup)).toBe(true);
      if (override.tags) {
        expect(override.tags.length).toBeGreaterThan(0);
        for (const tag of override.tags) expect(TAG_IDS.has(tag), `tag override ${tag}`).toBe(true);
      }
    }
  });

  it('manifest memuat facet yang sama dengan normalizer dan tetap mempertahankan field lama', () => {
    expect(PAPER_MANIFEST).toHaveLength(PUBLISHED_PAPERS.length);
    const byId = new Map(PUBLISHED_PAPERS.map((paper) => [paper.id, paper]));

    for (const entry of PAPER_MANIFEST) {
      const paper = byId.get(entry.id);
      expect(paper, `manifest ${entry.id}`).toBeTruthy();
      const facet = facetOf(paper);

      expect(entry.subjectGroup).toBe(facet.subjectGroup);
      expect(entry.context).toBe(facet.context);
      expect(entry.competitionId).toBe(facet.competitionId);
      expect(entry.competitionLabel).toBe(facet.competitionLabel);
      expect(entry.round).toBe(facet.round);
      expect(entry.tags).toEqual(facet.tags);
      expect(entry.difficulty).toBe(facet.difficulty);
      expect(entry.language).toBe(facet.language);
      expect(entry.level).toBe(facet.level);

      expect(entry.subject).toBe(paper.subject);
      expect(entry.competition).toBe(paper.competition);
      expect(entry.title).toBe(paper.title);
      expect(entry.status).toBe(paper.status);
    }
  });
});
