import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, FileCheck2, RotateCcw, Search, X } from 'lucide-react';
import {
  PUBLISHED_PAPER_MANIFEST as PUBLISHED_PAPERS,
  PAPER_SUBJECT_META,
  SUBJECT_GROUPS,
  CONTEXTS,
  COMPETITION_FAMILIES,
  TOPIC_TAGS,
  DIFFICULTY_BANDS,
  LANGUAGES,
  SORT_OPTIONS,
  computeFacetCounts,
  filterPapers,
  sortPapers,
  paperPath,
  formatPaperMeta,
  extractPaperYear
} from '../data/papers/manifest';
import { ORGANIZATION } from '../data/siteInfo';
import { englishPapersHubMeta, papersHubMeta } from '../utils/seoMeta';
import { PAPERS_HUB_FAQS, ENGLISH_PAPERS_HUB_FAQS } from '../utils/seoFaqs';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getStudyState, STUDY_STATE_EVENT } from '../utils/progress';
import { progressIdSets } from '../utils/paperStudy';

const PAGE_SIZE = 24;
const SEARCH_DEBOUNCE_MS = 200;

const LEVEL_OPTIONS = [
  { id: 'SD', label: 'SD (4–6)' },
  { id: 'SMP', label: 'SMP (7–9)' },
  { id: 'SMA', label: 'SMA (10–12)' }
];

const LEVEL_IDS = new Set(LEVEL_OPTIONS.map((level) => level.id));
const SUBJECT_GROUP_IDS = new Set(SUBJECT_GROUPS.map((group) => group.id));
const CONTEXT_IDS = new Set(CONTEXTS.map((context) => context.id));
const FAMILY_IDS = new Set(COMPETITION_FAMILIES.map((family) => family.id));
const DIFFICULTY_IDS = new Set(DIFFICULTY_BANDS.map((band) => band.id));
const LANGUAGE_IDS = new Set(LANGUAGES.map((language) => language.id));
const SORT_IDS = new Set(SORT_OPTIONS.map((option) => option.id));

const SUBJECT_GROUP_BY_LEGACY = new Map();
for (const group of SUBJECT_GROUPS) {
  for (const legacyId of group.legacySubjectIds) {
    SUBJECT_GROUP_BY_LEGACY.set(legacyId, group.id);
  }
}

const CONTEXT_LABELS = new Map(CONTEXTS.map((context) => [context.id, context.label]));
const LANGUAGE_LABELS = new Map(LANGUAGES.map((language) => [language.id, language.label]));
const DIFFICULTY_LABELS = new Map(DIFFICULTY_BANDS.map((band) => [band.id, band.label]));
const FAMILY_LABELS = new Map(COMPETITION_FAMILIES.map((family) => [family.id, family.label]));
const LEVEL_LABELS = new Map(LEVEL_OPTIONS.map((level) => [level.id, level.label]));

const TAG_LABELS = new Map();
const TOPIC_TAG_OPTIONS = [];
for (const tags of Object.values(TOPIC_TAGS)) {
  for (const tag of tags) {
    if (!TAG_LABELS.has(tag.id)) {
      TAG_LABELS.set(tag.id, tag.label);
      TOPIC_TAG_OPTIONS.push(tag);
    }
  }
}
const TAG_IDS = new Set(TAG_LABELS.keys());

const SORT_ALIASES = {
  default: 'rekomendasi',
  newest: 'terbaru',
  oldest: 'terlama',
  title: 'judul',
  items: 'soal-desc'
};

const sumCounts = (counts) => Object.values(counts || {}).reduce((total, value) => total + value, 0);

function parseNumberParam(raw, min, max, fallback) {
  if (raw === null || raw === undefined || raw === '') return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < min || value > max) return fallback;
  return value;
}

function parseSort(raw) {
  if (SORT_IDS.has(raw)) return raw;
  return SORT_ALIASES[raw] || 'rekomendasi';
}

function toLink(pathname, params) {
  const search = params.toString();
  return { pathname, search: search ? `?${search}` : '' };
}

export function PapersHubPage() {
  const { subject } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const isEnglishHub = subject === 'english';

  const query = params.get('q') || '';
  const contextFilter = CONTEXT_IDS.has(params.get('konteks')) ? params.get('konteks') : 'all';
  const levelFilter = LEVEL_IDS.has(params.get('jenjang')) ? params.get('jenjang') : 'all';
  const gradeFilter = parseNumberParam(params.get('kelas'), 1, 12, 'all');
  const familyFilter = FAMILY_IDS.has(params.get('kompetisi')) ? params.get('kompetisi') : 'all';
  const yearFilter = parseNumberParam(params.get('tahun'), 2000, 2099, 'all');
  const difficultyFilter = DIFFICULTY_IDS.has(params.get('kesulitan')) ? params.get('kesulitan') : 'all';
  const tagFilter = TAG_IDS.has(params.get('tag')) ? params.get('tag') : 'all';
  const sortBy = parseSort(params.get('sort'));
  const savedOnly = params.get('simpan') === '1';
  const completedOnly = params.get('selesai') === '1';

  // /paket-soal/english selalu membatasi bank soal ke paket English + dwibahasa.
  const rawLanguage = params.get('lang') || 'all';
  const languageFilter = isEnglishHub
    ? (rawLanguage === 'en' || rawLanguage === 'bilingual' ? rawLanguage : 'all')
    : (LANGUAGE_IDS.has(rawLanguage) ? rawLanguage : 'all');

  /*
   * Skema URL subjek:
   * - Path /paket-soal/:subject tetap menjadi sub-bank lama yang sudah terindeks:
   *   /paket-soal/matematika = paket Matematika sekolah,
   *   /paket-soal/olimpiade-mat = paket olimpiade Matematika.
   *   Path sengaja TIDAK digabung menjadi satu grup, agar dua URL lama tidak
   *   berubah menjadi halaman duplikat dengan canonical yang berbeda.
   * - Grup mapel lintas sub-bank dipilih lewat ?subjek=<subjectGroupId>.
   * - /paket-soal/english memakai ?subjek= agar tetap berada dalam cakupan English hub.
   */
  const pathLegacySubject = !isEnglishHub && subject && PAPER_SUBJECT_META[subject] ? subject : null;
  const pathSubjectMeta = pathLegacySubject ? PAPER_SUBJECT_META[pathLegacySubject] : null;
  const querySubjectGroup = SUBJECT_GROUP_IDS.has(params.get('subjek')) ? params.get('subjek') : null;
  const subjectGroupFilter = querySubjectGroup || 'all';
  const activeSubjectGroup = SUBJECT_GROUPS.find((group) => group.id === subjectGroupFilter) || null;

  const [searchInput, setSearchInput] = useState(query);
  const [syncedQuery, setSyncedQuery] = useState(query);
  const [paperProgressMap, setPaperProgressMap] = useState({});

  // Sinkronkan input dengan URL (reload/back-forward) tanpa setState di dalam effect.
  if (query !== syncedQuery) {
    setSyncedQuery(query);
    setSearchInput(query);
  }

  useEffect(() => {
    if (searchInput === query) return undefined;
    const timer = window.setTimeout(() => {
      const trimmed = searchInput.trim();
      setParams((current) => {
        const next = new URLSearchParams(current);
        if (trimmed) next.set('q', searchInput);
        else next.delete('q');
        next.delete('page');
        return next;
      }, { replace: true });
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [searchInput, query, setParams]);

  useEffect(() => {
    const sync = () => setPaperProgressMap(getStudyState().papers || {});
    sync();
    window.addEventListener(STUDY_STATE_EVENT, sync);
    return () => window.removeEventListener(STUDY_STATE_EVENT, sync);
  }, []);

  const { savedIds, completedIds } = useMemo(() => progressIdSets(paperProgressMap), [paperProgressMap]);

  const englishCount = useMemo(
    () => filterPapers(PUBLISHED_PAPERS, { language: ['en', 'bilingual'] }).length,
    []
  );

  const metaSubject = isEnglishHub
    ? 'english'
    : subject && PAPER_SUBJECT_META[subject]
      ? subject
      : 'all';
  useDocumentMeta(isEnglishHub ? englishPapersHubMeta(englishCount) : papersHubMeta(metaSubject));

  const scopePapers = useMemo(
    () => (isEnglishHub ? filterPapers(PUBLISHED_PAPERS, { language: ['en', 'bilingual'] }) : PUBLISHED_PAPERS),
    [isEnglishHub]
  );

  const searchTerm = query.trim();
  const filters = useMemo(() => {
    const next = {};
    if (pathLegacySubject) next.subject = pathLegacySubject;
    if (subjectGroupFilter !== 'all') next.subjectGroup = subjectGroupFilter;
    if (contextFilter !== 'all') next.context = contextFilter;
    if (languageFilter !== 'all') next.language = languageFilter;
    if (levelFilter !== 'all') next.level = levelFilter;
    if (gradeFilter !== 'all') next.grade = gradeFilter;
    if (familyFilter !== 'all') next.competitionId = familyFilter;
    if (yearFilter !== 'all') next.year = yearFilter;
    if (difficultyFilter !== 'all') next.difficulty = difficultyFilter;
    if (tagFilter !== 'all') next.tag = tagFilter;
    if (savedOnly) next.savedIds = savedIds;
    if (completedOnly) next.completedIds = completedIds;
    if (searchTerm) next.search = searchTerm;
    return next;
  }, [
    pathLegacySubject,
    subjectGroupFilter,
    contextFilter,
    languageFilter,
    levelFilter,
    gradeFilter,
    familyFilter,
    yearFilter,
    difficultyFilter,
    tagFilter,
    searchTerm,
    savedOnly,
    completedOnly,
    savedIds,
    completedIds
  ]);

  const matchingPapers = useMemo(() => filterPapers(scopePapers, filters), [scopePapers, filters]);
  const facetCounts = useMemo(() => computeFacetCounts(scopePapers, filters), [scopePapers, filters]);
  const baseFacetCounts = useMemo(() => computeFacetCounts(scopePapers, {}), [scopePapers]);

  const sortedPapers = useMemo(() => sortPapers(matchingPapers, sortBy), [matchingPapers, sortBy]);
  const totalMatches = sortedPapers.length;
  const requestedPage = parseNumberParam(params.get('page'), 1, Number.MAX_SAFE_INTEGER, 1);
  const pageCount = Math.max(1, Math.ceil(totalMatches / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, pageCount);
  const visiblePapers = sortedPapers.slice(0, currentPage * PAGE_SIZE);
  const shownCount = visiblePapers.length;

  const updateFilter = (key, value) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      const isDefault = value === undefined
        || value === null
        || value === ''
        || value === 'all'
        || value === 'ALL'
        || (key === 'sort' && value === 'rekomendasi');
      if (isDefault) next.delete(key);
      else next.set(key, String(value));
      next.delete('page');
      return next;
    });
  };

  const removeFilter = (key) => {
    if (key === 'subject' && pathLegacySubject) {
      const next = new URLSearchParams(params);
      next.delete('page');
      navigate(toLink('/paket-soal', next));
      return;
    }
    if (key === 'q') setSearchInput('');
    updateFilter(key, null);
  };

  const resetAllFilters = () => {
    if (pathLegacySubject) {
      navigate({ pathname: '/paket-soal', search: '' });
      return;
    }
    setParams(new URLSearchParams());
  };

  const subjectLinkFor = (groupId) => {
    const next = new URLSearchParams(params);
    next.delete('subjek');
    next.delete('page');
    const basePath = isEnglishHub ? '/paket-soal/english' : '/paket-soal';

    if (groupId === 'all') return toLink(basePath, next);

    next.set('subjek', groupId);
    return toLink(basePath, next);
  };

  const activeFilters = [];
  if (searchTerm) {
    activeFilters.push({ key: 'q', label: 'Pencarian', value: `“${searchTerm}”` });
  }
  if (pathLegacySubject) {
    activeFilters.push({ key: 'subject', label: 'Sub-bank', value: pathSubjectMeta.label });
  }
  if (activeSubjectGroup) {
    activeFilters.push({ key: 'subjek', label: 'Grup mapel', value: activeSubjectGroup.label });
  }
  if (contextFilter !== 'all') {
    activeFilters.push({ key: 'konteks', label: 'Konteks', value: CONTEXT_LABELS.get(contextFilter) });
  }
  if (languageFilter !== 'all') {
    activeFilters.push({ key: 'lang', label: 'Bahasa', value: LANGUAGE_LABELS.get(languageFilter) });
  }
  if (levelFilter !== 'all') {
    activeFilters.push({ key: 'jenjang', label: 'Jenjang', value: LEVEL_LABELS.get(levelFilter) });
  }
  if (gradeFilter !== 'all') {
    activeFilters.push({ key: 'kelas', label: 'Kelas', value: `Kelas ${gradeFilter}` });
  }
  if (familyFilter !== 'all') {
    activeFilters.push({ key: 'kompetisi', label: 'Kompetisi', value: FAMILY_LABELS.get(familyFilter) });
  }
  if (yearFilter !== 'all') {
    activeFilters.push({ key: 'tahun', label: 'Tahun', value: String(yearFilter) });
  }
  if (difficultyFilter !== 'all') {
    activeFilters.push({ key: 'kesulitan', label: 'Kesulitan', value: DIFFICULTY_LABELS.get(difficultyFilter) });
  }
  if (tagFilter !== 'all') {
    activeFilters.push({ key: 'tag', label: 'Tag topik', value: TAG_LABELS.get(tagFilter) });
  }
  if (savedOnly) {
    activeFilters.push({ key: 'simpan', label: 'Progres', value: 'Disimpan' });
  }
  if (completedOnly) {
    activeFilters.push({ key: 'selesai', label: 'Progres', value: 'Selesai' });
  }

  const hasActiveFilters = activeFilters.length > 0;
  const showReset = hasActiveFilters || sortBy !== 'rekomendasi' || requestedPage > 1;

  const activeGroupForDisplay = subjectGroupFilter !== 'all'
    ? subjectGroupFilter
    : pathLegacySubject
      ? SUBJECT_GROUP_BY_LEGACY.get(pathLegacySubject) || null
      : null;
  const visibleSubjectGroups = SUBJECT_GROUPS.filter(
    (group) => (baseFacetCounts.subjectGroup[group.id] || 0) > 0 || activeGroupForDisplay === group.id
  );
  const subjectAllCount = sumCounts(facetCounts.subjectGroup);
  const contextAllCount = sumCounts(facetCounts.context);
  const languageAllCount = sumCounts(facetCounts.language);
  const levelAllCount = sumCounts(facetCounts.level);

  const languageOptions = LANGUAGES.filter((language) => !isEnglishHub || language.id !== 'id');
  const familyOptions = COMPETITION_FAMILIES.filter(
    (family) => (baseFacetCounts.competitionId[family.id] || 0) > 0 || familyFilter === family.id
  );
  const yearOptions = Object.keys(baseFacetCounts.year || {})
    .map(Number)
    .sort((a, b) => b - a);
  if (yearFilter !== 'all' && !yearOptions.includes(yearFilter)) yearOptions.push(yearFilter);
  const gradeOptions = Object.keys(baseFacetCounts.grade || {})
    .map(Number)
    .sort((a, b) => a - b);
  if (gradeFilter !== 'all' && !gradeOptions.includes(gradeFilter)) gradeOptions.push(gradeFilter);
  const difficultyOptions = DIFFICULTY_BANDS.filter(
    (band) => (baseFacetCounts.difficulty[band.id] || 0) > 0 || difficultyFilter === band.id
  );
  const tagOptions = TOPIC_TAG_OPTIONS.filter(
    (tag) => (baseFacetCounts.tag[tag.id] || 0) > 0 || tagFilter === tag.id
  );

  const loadMoreParams = new URLSearchParams(params);
  loadMoreParams.set('page', String(currentPage + 1));
  const hasMore = shownCount < totalMatches;
  const baseHubPath = isEnglishHub ? '/paket-soal/english' : '/paket-soal';

  return (
    <div className="handbook-container seo-page" lang={isEnglishHub ? 'en' : 'id'}>
      <nav className="seo-breadcrumb" aria-label="Navigasi">
        <Link to="/">Beranda</Link> › <Link to="/paket-soal">Paket Soal</Link>
        {isEnglishHub && <> › <span>English Papers</span></>}
        {!isEnglishHub && (pathSubjectMeta || activeSubjectGroup) && (
          <> › <span>{pathSubjectMeta?.label || activeSubjectGroup.label}</span></>
        )}
      </nav>

      <section className="info-hero">
        <h1>{isEnglishHub ? `International & English Practice Papers — ${ORGANIZATION.name}` : `Paket Soal ${ORGANIZATION.name}`}</h1>
        <p style={{ margin: 0 }}>
          {isEnglishHub
            ? 'Curated English and bilingual math & science competition papers (AMC 8/10/12, SASMO, SMO, IKMC, HKIMO, TIMO, SIMOC, and Cambridge IGCSE) with exact answer keys, principles, step-by-step solutions, and marking rubrics.'
            : 'Kumpulan soal terstruktur Matematika, Sains (IPA, Fisika, Kimia, Biologi), dan Olimpiade lengkap dengan kunci jawaban exact/SI, langkah penyelesaian bertahap, serta rubrik B1/M1/A1 dalam bahasa asli sumbernya.'}
        </p>
      </section>

      <div className="papers-hub-search-row">
        <div className="formula-search-box">
          <Search size={15} />
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Cari judul, kompetisi, tahun, atau topik paket soal..."
            aria-label="Cari paket soal"
          />
        </div>
      </div>

      <div className="papers-filter-panel">
        <fieldset className="papers-facet-group">
          <legend className="papers-facet-legend">Mata pelajaran</legend>
          <div className="papers-facet-row">
            <Link
              to={subjectLinkFor('all')}
              className={`btn papers-facet-pill ${!activeGroupForDisplay ? 'is-active' : ''}`}
              aria-current={!activeGroupForDisplay ? 'page' : undefined}
            >
              Semua <span className="papers-facet-count">({subjectAllCount})</span>
            </Link>
            {visibleSubjectGroups.map((group) => (
              <Link
                key={group.id}
                to={subjectLinkFor(group.id)}
                className={`btn papers-facet-pill ${activeGroupForDisplay === group.id ? 'is-active' : ''}`}
                aria-current={activeGroupForDisplay === group.id ? 'page' : undefined}
              >
                {group.label} <span className="papers-facet-count">({facetCounts.subjectGroup[group.id] || 0})</span>
              </Link>
            ))}
          </div>
        </fieldset>

        <fieldset className="papers-facet-group">
          <legend className="papers-facet-legend">Konteks</legend>
          <div className="papers-facet-row">
            <button
              type="button"
              className={`btn papers-facet-pill ${contextFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={contextFilter === 'all'}
              onClick={() => updateFilter('konteks', 'all')}
            >
              Semua <span className="papers-facet-count">({contextAllCount})</span>
            </button>
            {CONTEXTS.map((context) => (
              <button
                key={context.id}
                type="button"
                className={`btn papers-facet-pill ${contextFilter === context.id ? 'is-active' : ''}`}
                aria-pressed={contextFilter === context.id}
                onClick={() => updateFilter('konteks', context.id)}
              >
                {context.label} <span className="papers-facet-count">({facetCounts.context[context.id] || 0})</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="papers-facet-group">
          <legend className="papers-facet-legend">Bahasa</legend>
          <div className="papers-facet-row">
            <button
              type="button"
              className={`btn papers-facet-pill ${languageFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={languageFilter === 'all'}
              onClick={() => updateFilter('lang', 'all')}
            >
              Semua <span className="papers-facet-count">({languageAllCount})</span>
            </button>
            {languageOptions.map((language) => (
              <button
                key={language.id}
                type="button"
                className={`btn papers-facet-pill ${languageFilter === language.id ? 'is-active' : ''}`}
                aria-pressed={languageFilter === language.id}
                onClick={() => updateFilter('lang', language.id)}
              >
                {language.label} <span className="papers-facet-count">({facetCounts.language[language.id] || 0})</span>
              </button>
            ))}
            <Link
              to="/paket-soal/english"
              className="btn papers-cross-hub-link"
              aria-current={isEnglishHub ? 'page' : undefined}
            >
              Hub lintas mapel: English &amp; Bilingual ({englishCount})
            </Link>
          </div>
        </fieldset>

        <fieldset className="papers-facet-group">
          <legend className="papers-facet-legend">Jenjang</legend>
          <div className="papers-facet-row">
            <button
              type="button"
              className={`btn papers-facet-pill ${levelFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={levelFilter === 'all'}
              onClick={() => updateFilter('jenjang', 'all')}
            >
              Semua <span className="papers-facet-count">({levelAllCount})</span>
            </button>
            {LEVEL_OPTIONS.map((level) => (
              <button
                key={level.id}
                type="button"
                className={`btn papers-facet-pill ${levelFilter === level.id ? 'is-active' : ''}`}
                aria-pressed={levelFilter === level.id}
                onClick={() => updateFilter('jenjang', level.id)}
              >
                {level.label} <span className="papers-facet-count">({facetCounts.level[level.id] || 0})</span>
              </button>
            ))}
          </div>
        </fieldset>

        {(savedIds.size > 0 || completedIds.size > 0) && (
          <fieldset className="papers-facet-group">
            <legend className="papers-facet-legend">Progres saya</legend>
            <div className="papers-facet-row">
              <button
                type="button"
                className={`btn papers-facet-pill ${!savedOnly && !completedOnly ? 'is-active' : ''}`}
                aria-pressed={!savedOnly && !completedOnly}
                onClick={() => {
                  updateFilter('simpan', null);
                  updateFilter('selesai', null);
                }}
              >
                Semua
              </button>
              <button
                type="button"
                className={`btn papers-facet-pill ${savedOnly ? 'is-active' : ''}`}
                aria-pressed={savedOnly}
                onClick={() => updateFilter('simpan', savedOnly ? 'all' : '1')}
              >
                Disimpan <span className="papers-facet-count">({savedIds.size})</span>
              </button>
              <button
                type="button"
                className={`btn papers-facet-pill ${completedOnly ? 'is-active' : ''}`}
                aria-pressed={completedOnly}
                onClick={() => updateFilter('selesai', completedOnly ? 'all' : '1')}
              >
                Selesai <span className="papers-facet-count">({completedIds.size})</span>
              </button>
            </div>
          </fieldset>
        )}

        <div className="papers-select-grid">
          <label className="papers-select-field">
            <span>Kompetisi</span>
            <select
              className="filter-select"
              value={familyFilter}
              onChange={(event) => updateFilter('kompetisi', event.target.value)}
            >
              <option value="all">Semua Kompetisi</option>
              {familyOptions.map((family) => (
                <option key={family.id} value={family.id}>
                  {family.label} ({facetCounts.competitionId[family.id] || 0})
                </option>
              ))}
            </select>
          </label>

          <label className="papers-select-field">
            <span>Tahun</span>
            <select
              className="filter-select"
              value={yearFilter === 'all' ? 'all' : String(yearFilter)}
              onChange={(event) => updateFilter('tahun', event.target.value)}
            >
              <option value="all">Semua Tahun</option>
              {yearOptions.map((year) => (
                <option key={year} value={String(year)}>
                  {year} ({facetCounts.year[year] || 0})
                </option>
              ))}
            </select>
          </label>

          <label className="papers-select-field">
            <span>Kelas</span>
            <select
              className="filter-select"
              value={gradeFilter === 'all' ? 'all' : String(gradeFilter)}
              onChange={(event) => updateFilter('kelas', event.target.value)}
            >
              <option value="all">Semua Kelas</option>
              {gradeOptions.map((grade) => (
                <option key={grade} value={String(grade)}>
                  Kelas {grade} ({facetCounts.grade[grade] || 0})
                </option>
              ))}
            </select>
          </label>

          <label className="papers-select-field">
            <span>Kesulitan</span>
            <select
              className="filter-select"
              value={difficultyFilter}
              onChange={(event) => updateFilter('kesulitan', event.target.value)}
            >
              <option value="all">Semua Kesulitan</option>
              {difficultyOptions.map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label} ({facetCounts.difficulty[band.id] || 0})
                </option>
              ))}
            </select>
          </label>

          <label className="papers-select-field">
            <span>Tag topik</span>
            <select
              className="filter-select"
              value={tagFilter}
              onChange={(event) => updateFilter('tag', event.target.value)}
            >
              <option value="all">Semua Tag</option>
              {tagOptions.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.label} ({facetCounts.tag[tag.id] || 0})
                </option>
              ))}
            </select>
          </label>

          <label className="papers-select-field">
            <span>Urutkan</span>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(event) => updateFilter('sort', event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {(hasActiveFilters || showReset) && (
        <div className="papers-active-filter-bar">
          {hasActiveFilters && <span className="papers-active-filter-label">Filter aktif:</span>}
          <ul className="papers-active-filter-list">
            {activeFilters.map((filter) => (
              <li key={filter.key} className="papers-filter-chip">
                <span>{filter.label}: {filter.value}</span>
                <button
                  type="button"
                  aria-label={`Hapus filter ${filter.label}`}
                  onClick={() => removeFilter(filter.key)}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          {showReset && (
            <button type="button" className="papers-reset-button" onClick={resetAllFilters}>
              <RotateCcw size={13} aria-hidden="true" /> Reset
            </button>
          )}
        </div>
      )}

      <p className="papers-count-summary papers-hub-summary" role="status" aria-live="polite">
        Menampilkan <strong>{shownCount}</strong> dari <strong>{totalMatches}</strong> paket soal
        {hasActiveFilters ? ` · ${activeFilters.length} filter aktif` : ''}
      </p>

      {totalMatches === 0 ? (
        <section className="papers-empty-state" aria-labelledby="papers-empty-title">
          <h2 id="papers-empty-title">Belum ada paket soal yang cocok</h2>
          <p>Tidak ada paket soal untuk kombinasi filter berikut:</p>
          <ul className="papers-empty-filter-list">
            {activeFilters.map((filter) => (
              <li key={filter.key}>
                <span>{filter.label}: {filter.value}</span>
                <button type="button" onClick={() => removeFilter(filter.key)}>
                  Hapus filter {filter.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="papers-empty-actions">
            <button type="button" className="btn btn-subtle" onClick={resetAllFilters}>
              <RotateCcw size={14} aria-hidden="true" /> Hapus semua filter
            </button>
            <Link className="btn btn-royal" to={baseHubPath}>
              {isEnglishHub ? 'Lihat semua paket English & Bilingual' : 'Lihat semua paket soal'}
            </Link>
          </div>
        </section>
      ) : (
        <>
          <div className="info-grid">
            {visiblePapers.map((paper) => {
              const meta = PAPER_SUBJECT_META[paper.subject] || {};
              const subjectLabel = meta.shortLabel || paper.subject;
              const accent = meta.color || '#12337A';
              const info = formatPaperMeta(paper);
              const prog = paperProgressMap[paper.id];
              const year = extractPaperYear(paper);
              const difficultyId = paper.difficulty || 'menengah';
              const difficultyLabel = DIFFICULTY_LABELS.get(difficultyId) || difficultyId;
              const tags = (Array.isArray(paper.tags) ? paper.tags : []).slice(0, 3);
              return (
                <article key={paper.id} className="info-card paper-card" style={{ '--card-accent': accent }}>
                  <div className="paper-card-badges">
                    <span className="badge badge-smp" title={subjectLabel}>{info.tag}</span>
                    {year ? <span className="paper-year-pill">Tahun {year}</span> : null}
                    <span className={`paper-difficulty-pill is-${difficultyId}`}>{difficultyLabel}</span>
                    {prog?.completed && <span className="paper-status-pill is-done"><CheckCircle2 size={12} /> Selesai</span>}
                    {prog?.bookmarked && <span className="paper-status-pill is-saved"><Bookmark size={12} /></span>}
                    <span className="lang-pill" title="Bahasa soal" aria-label={`Bahasa soal: ${info.lang}`}>{info.lang}</span>
                  </div>
                  <h2 className="paper-card-title">
                    <Link to={paperPath(paper)}>{paper.title}</Link>
                  </h2>
                  <p className="paper-card-meta">
                    <strong>{info.itemsLabel}</strong>
                    {info.score ? ` · ${info.score}` : ''} · {info.track}
                  </p>
                  <p className="paper-card-topic">{paper.topic}</p>
                  {tags.length > 0 && (
                    <ul className="paper-card-tags" aria-label="Tag topik">
                      {tags.map((tagId) => (
                        <li key={tagId} className="paper-topic-tag">{TAG_LABELS.get(tagId) || tagId}</li>
                      ))}
                    </ul>
                  )}
                  <Link to={paperPath(paper)} className="btn btn-royal paper-card-cta">
                    <FileCheck2 size={15} /> Buka Paket &amp; Rubrik <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="papers-load-more-row">
              <Link className="btn btn-outline papers-load-more" to={{ search: `?${loadMoreParams.toString()}` }}>
                Muat lebih banyak <span className="papers-load-more-count">({totalMatches - shownCount} lagi)</span>
              </Link>
            </div>
          )}
        </>
      )}

      <section className="info-card seo-faq-box" aria-label={isEnglishHub ? 'Frequently Asked Questions' : 'Pertanyaan Umum'} style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>
          {isEnglishHub ? 'Frequently Asked Questions' : 'Pertanyaan Umum Paket Soal'}
        </h2>
        <div className="seo-faq-grid">
          {(isEnglishHub ? ENGLISH_PAPERS_HUB_FAQS : PAPERS_HUB_FAQS).map((f) => (
            <div key={f.question} className="seo-faq-item">
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default PapersHubPage;
