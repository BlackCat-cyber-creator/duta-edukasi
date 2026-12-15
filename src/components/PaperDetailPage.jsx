import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Circle,
  PenLine,
  BookOpen,
  Printer,
  RotateCcw,
  Flag,
  Loader2,
  Bookmark,
  ArrowLeft,
  ArrowRight,
  Trophy,
  ListChecks,
  ChevronDown,
  ChevronUp,
  Maximize2,
  ImageOff,
  X
} from 'lucide-react';
import {
  PUBLISHED_PAPER_MANIFEST,
  getManifestBySlug,
  loadPaperBySlug,
  buildCorrectionIssueUrl,
  PAPER_SUBJECT_META,
  paperPath,
  subjectHubPath,
  formatPaperMeta,
  getRelatedPapers,
  competitionOfPaper,
  normalizePaperFacets,
  TOPIC_TAGS,
  DIFFICULTY_BANDS
} from '../data/papers/manifest';
import { findChapterIndex } from '../data/curriculumData';
import { ORGANIZATION } from '../data/siteInfo';
import { SITE_URL, chapterPath } from '../utils/seoRoutes';
import { paperDetailMeta } from '../utils/seoMeta';
import { getPaperFaqs } from '../utils/seoFaqs';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  getPaperProgress,
  updatePaperProgress,
  toggleBookmark,
  isBookmarked,
  recordRecentActivity
} from '../utils/progress';
import { MathText } from './MathRenderer';
import { parsePaperPart, evaluatePaperPartAnswer } from '../utils/paperInteractive';
import {
  buildPartIndex,
  nextUnansweredPart,
  relatedPapersBySharedTags,
  summarizePaperProgress
} from '../utils/paperStudy';
import { setActiveAiPageContext, clearActiveAiPageContext } from '../utils/aiPageContext';

const TOPIC_TAG_LABELS = Object.fromEntries(
  Object.values(TOPIC_TAGS).flat().map((tag) => [tag.id, tag.label])
);

const PART_STATUS_META = {
  unanswered: { label: 'Belum dijawab', Icon: Circle },
  answered: { label: 'Terjawab', Icon: PenLine },
  correct: { label: 'Benar', Icon: CheckCircle2 },
  incorrect: { label: 'Salah', Icon: XCircle },
  essay: { label: 'Esai', Icon: BookOpen }
};

function tagLabel(tagId) {
  return TOPIC_TAG_LABELS[tagId] || tagId;
}

function PaperFigure({ fig, style }) {
  const [failed, setFailed] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useRef(null);
  const caption = fig.caption || '';
  const alt = fig.alt || caption || 'Gambar soal';

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const previouslyFocused = typeof document !== 'undefined' ? document.activeElement : null;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setZoomOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    if (dialogRef.current) dialogRef.current.focus();
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [zoomOpen]);

  const handleImageError = () => {
    setFailed(true);
    setZoomOpen(false);
  };

  return (
    <figure className={`paper-figure${failed ? ' is-failed' : ''}`} style={style}>
      {failed ? (
        <div className="paper-figure-fallback" role="status">
          <ImageOff size={22} aria-hidden="true" />
          <p>Gambar tidak dapat dimuat.</p>
          <a href={fig.src} target="_blank" rel="noopener noreferrer">
            Buka gambar di tab baru
          </a>
        </div>
      ) : (
        <>
          <img src={fig.src} alt={alt} loading="lazy" decoding="async" onError={handleImageError} />
          <div className="paper-figure-tools no-print">
            <button type="button" className="paper-figure-zoom" onClick={() => setZoomOpen(true)}>
              <Maximize2 size={13} aria-hidden="true" /> Perbesar
            </button>
          </div>
        </>
      )}
      {caption && <figcaption>{caption}</figcaption>}
      {zoomOpen && (
        <div
          className="paper-lightbox no-print"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          tabIndex={-1}
          ref={dialogRef}
          onClick={() => setZoomOpen(false)}
        >
          <div className="paper-lightbox-body" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="paper-lightbox-close"
              aria-label="Tutup pratinjau gambar"
              onClick={() => setZoomOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <img src={fig.src} alt={alt} onError={handleImageError} />
            {caption && <p className="paper-lightbox-caption">{caption}</p>}
          </div>
        </div>
      )}
    </figure>
  );
}

function parseRubricMarks(code) {
  const m = String(code || '').match(/^[BMA](\d+(?:\.\d+)?)$/i);
  return m ? Number(m[1]) : 0;
}

function computeEarnedMarks(paper, checkedRubrics, routeKey) {
  if (!paper) return 0;
  let earned = 0;
  for (const q of paper.questions) {
    for (const pt of q.parts) {
      (pt.rubric || []).forEach((r, idx) => {
        const rKey = `${routeKey}::${q.no}-${pt.label}-${idx}`;
        if (checkedRubrics[rKey]) earned += parseRubricMarks(r.code);
      });
    }
  }
  return Math.round(earned * 100) / 100;
}

export function PaperDetailPage() {
  const { subject, slug } = useParams();
  return <PaperDetailInner key={`${subject || ''}/${slug || ''}`} subject={subject} slug={slug} />;
}

function PaperDetailInner({ subject, slug }) {
  const manifestEntry = useMemo(() => getManifestBySlug(subject, slug), [subject, slug]);
  useDocumentMeta(
    manifestEntry
      ? paperDetailMeta(manifestEntry)
      : { title: `Paket Soal Tidak Ditemukan | ${ORGANIZATION.name}`, description: '', path: '/paket-soal', noindex: true }
  );

  const [loadedState, setLoadedState] = useState({ key: '', paper: null, error: false });
  const [revealedKeys, setRevealedKeys] = useState({});
  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [responses, setResponses] = useState(() => (
    manifestEntry ? (getPaperProgress(manifestEntry.id)?.responses || {}) : {}
  ));
  const [checkedParts, setCheckedParts] = useState(() => (
    manifestEntry ? (getPaperProgress(manifestEntry.id)?.checkedParts || {}) : {}
  ));
  const [checkedRubrics, setCheckedRubrics] = useState(() => (
    manifestEntry ? (getPaperProgress(manifestEntry.id)?.checkedRubrics || {}) : {}
  ));
  const [completed, setCompleted] = useState(() => (
    manifestEntry ? Boolean(getPaperProgress(manifestEntry.id)?.completed) : false
  ));
  const [bookmarked, setBookmarked] = useState(() => (
    manifestEntry ? isBookmarked(paperPath(manifestEntry)) : false
  ));
  const [printMode, setPrintMode] = useState('full');
  const [indexOpen, setIndexOpen] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const routeKey = manifestEntry ? `${manifestEntry.subject}/${manifestEntry.slug}` : '';

  useEffect(() => {
    if (!manifestEntry) return undefined;
    let active = true;

    loadPaperBySlug(manifestEntry.subject, manifestEntry.slug)
      .then((loaded) => {
        if (!active) return;
        setLoadedState({ key: routeKey, paper: loaded, error: !loaded });
        if (loaded) {
          const info = formatPaperMeta(loaded);
          recordRecentActivity({
            path: paperPath(loaded),
            title: loaded.title,
            type: 'paper',
            meta: `${info.tag} · ${info.itemsLabel}`
          });
        }
      })
      .catch(() => {
        if (!active) return;
        setLoadedState({ key: routeKey, paper: null, error: true });
      });
    return () => {
      active = false;
    };
  }, [manifestEntry, routeKey, retryCount]);

  useEffect(() => {
    const onAfterPrint = () => setPrintMode('full');
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const currentLoadedPaper = loadedState.key === routeKey ? loadedState.paper : null;
  useEffect(() => {
    if (!currentLoadedPaper) return undefined;
    const path = paperPath(currentLoadedPaper);
    setActiveAiPageContext({
      path,
      kind: 'paper',
      title: currentLoadedPaper.title,
      subject: currentLoadedPaper.subject,
      topic: currentLoadedPaper.topic || '',
      getExcerpt: () => {
        const questions = currentLoadedPaper.questions || [];
        if (!questions.length) return '';
        let targetQ = questions[0];
        if (typeof document !== 'undefined' && typeof window !== 'undefined') {
          const cards = [...document.querySelectorAll('[data-ai-question]')];
          let bestCard = null;
          let bestDist = Infinity;
          for (const el of cards) {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
            const dist = Math.abs(rect.top - 96);
            if (dist < bestDist) {
              bestDist = dist;
              bestCard = el;
            }
          }
          const qNo = bestCard?.getAttribute('data-ai-question');
          if (qNo) {
            const found = questions.find((item) => String(item.no) === String(qNo));
            if (found) targetQ = found;
          }
        }
        // Stem panjang sering menyimpan data penting di kalimat terakhir ("final speed
        // 32.5"). Ambil awal + akhir stem, lalu prompt bagian, agar tutor tidak salah
        // membaca angka hasil hitungan murid sebagai data soal.
        const stem = String(targetQ.stem || '').replace(/\s+/g, ' ').trim();
        const shortStem = stem.length > 900
          ? `${stem.slice(0, 600).trimEnd()} … ${stem.slice(-300).trimStart()}`
          : stem;
        const prompts = (targetQ.parts || [])
          .slice(0, 4)
          .map((pt) => (pt?.label ? `(${pt.label}) ${pt.prompt || ''}` : pt?.prompt || ''))
          .join(' ');
        return `Soal ${targetQ.no}${targetQ.title ? ` (${targetQ.title})` : ''}: ${shortStem} ${prompts}`;
      }
    });
    return () => clearActiveAiPageContext(path);
  }, [currentLoadedPaper]);

  if (!manifestEntry) {
    return (
      <div className="handbook-container seo-page">
        <h1>Paket Soal Tidak Ditemukan</h1>
        <p>Paket soal yang Anda cari belum tersedia atau telah dipindahkan.</p>
        <Link className="btn btn-royal" to="/paket-soal" style={{ color: '#fff', textDecoration: 'none' }}>
          Kembali ke Daftar Paket Soal
        </Link>
      </div>
    );
  }

  const isCurrent = loadedState.key === routeKey;
  const paper = isCurrent ? loadedState.paper : null;

  if (!isCurrent) {
    return (
      <div className="handbook-container seo-page" lang={manifestEntry.lang || 'id'}>
        <nav className="seo-breadcrumb no-print" aria-label="Navigasi">
          <Link to="/">Beranda</Link> › <Link to="/paket-soal">Paket Soal</Link> ›{' '}
          <Link to={subjectHubPath(manifestEntry.subject)}>{PAPER_SUBJECT_META[manifestEntry.subject]?.label || manifestEntry.subject}</Link> ›{' '}
          <span>{manifestEntry.title}</span>
        </nav>
        <div className="route-fallback" role="status" style={{ minHeight: '35vh' }}>
          <Loader2 size={30} className="spinner route-fallback-icon" />
          <span>{manifestEntry.lang === 'en' ? 'Loading problem set...' : 'Memuat paket soal...'}</span>
        </div>
      </div>
    );
  }

  if (loadedState.error || !paper) {
    return (
      <div className="handbook-container seo-page">
        <h1>Gagal Memuat Paket Soal</h1>
        <p>Terjadi kendala saat mengunduh naskah soal. Periksa koneksi lalu coba lagi.</p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-royal" onClick={() => { setLoadedState({ key: '', paper: null, error: false }); setRetryCount((c) => c + 1); }}>
            Muat Ulang Paket
          </button>
          <Link className="btn btn-outline" to="/paket-soal" style={{ textDecoration: 'none' }}>
            Kembali ke Daftar Paket Soal
          </Link>
        </div>
      </div>
    );
  }

  const togglePartKey = (k) => setRevealedKeys((prev) => ({ ...prev, [k]: !prev[k] }));
  const togglePartSolution = (k) => setRevealedSolutions((prev) => ({ ...prev, [k]: !prev[k] }));

  const handleSelectMcq = (partKey, optKey) => {
    setResponses((prev) => {
      const nextResponses = { ...prev, [partKey]: optKey };
      setCheckedParts((prevChecked) => {
        const nextChecked = { ...prevChecked };
        delete nextChecked[partKey];
        updatePaperProgress(paper.id, {
          responses: nextResponses,
          checkedParts: nextChecked,
          totalMarks: paper.totalMarks
        });
        return nextChecked;
      });
      return nextResponses;
    });
  };

  const handleShortAnswerChange = (partKey, val) => {
    setResponses((prev) => {
      const nextResponses = { ...prev, [partKey]: val };
      if (checkedParts[partKey]) {
        setCheckedParts((prevChecked) => {
          const nextChecked = { ...prevChecked };
          delete nextChecked[partKey];
          updatePaperProgress(paper.id, {
            responses: nextResponses,
            checkedParts: nextChecked,
            totalMarks: paper.totalMarks
          });
          return nextChecked;
        });
      } else {
        updatePaperProgress(paper.id, {
          responses: nextResponses,
          totalMarks: paper.totalMarks
        });
      }
      return nextResponses;
    });
  };

  const handleCheckSinglePart = (partKey) => {
    if (!String(responses[partKey] || '').trim()) return;
    setCheckedParts((prev) => {
      const next = { ...prev, [partKey]: true };
      updatePaperProgress(paper.id, {
        responses,
        checkedParts: next,
        totalMarks: paper.totalMarks
      });
      return next;
    });
  };

  const handleCheckAllParts = () => {
    const nextChecked = { ...checkedParts };
    for (const q of paper.questions) {
      for (const pt of q.parts) {
        const partKey = `${routeKey}::${q.no}-${pt.label}`;
        const parsed = parsePaperPart(pt);
        if (parsed.kind !== 'essay') {
          nextChecked[partKey] = true;
        }
      }
    }
    setCheckedParts(nextChecked);
    updatePaperProgress(paper.id, {
      responses,
      checkedParts: nextChecked,
      totalMarks: paper.totalMarks
    });
  };

  const handleResetResponses = () => {
    setResponses({});
    setCheckedParts({});
    updatePaperProgress(paper.id, {
      responses: {},
      checkedParts: {},
      totalMarks: paper.totalMarks
    });
  };

  const toggleRubricCheck = (rKey) => {
    setCheckedRubrics((prev) => {
      const next = { ...prev, [rKey]: !prev[rKey] };
      const earned = computeEarnedMarks(paper, next, routeKey);
      updatePaperProgress(paper.id, {
        checkedRubrics: next,
        earnedMarks: earned,
        totalMarks: paper.totalMarks
      });
      return next;
    });
  };

  const resetScore = () => {
    setCheckedRubrics({});
    updatePaperProgress(paper.id, {
      checkedRubrics: {},
      earnedMarks: 0,
      totalMarks: paper.totalMarks
    });
  };

  const handleToggleCompleted = () => {
    const next = !completed;
    setCompleted(next);
    updatePaperProgress(paper.id, {
      completed: next,
      earnedMarks: computeEarnedMarks(paper, checkedRubrics, routeKey),
      totalMarks: paper.totalMarks
    });
  };

  const handleToggleBookmark = () => {
    const info = formatPaperMeta(paper);
    const saved = toggleBookmark({
      path: paperPath(paper),
      title: paper.title,
      type: 'paper',
      meta: `${info.tag} · ${info.itemsLabel}`,
      paperId: paper.id
    });
    setBookmarked(saved);
  };

  const revealAll = (open) => {
    setRevealedKeys((prev) => {
      const next = { ...prev };
      for (const q of paper.questions) {
        for (const pt of q.parts) next[`${routeKey}::${q.no}-${pt.label}`] = open;
      }
      return next;
    });
    setRevealedSolutions((prev) => {
      const next = { ...prev };
      for (const q of paper.questions) {
        for (const pt of q.parts) next[`${routeKey}::${q.no}-${pt.label}`] = open;
      }
      return next;
    });
  };

  const triggerPrintExam = () => {
    setPrintMode('exam');
    setTimeout(() => window.print(), 60);
  };

  const triggerPrintWithSolutions = () => {
    setPrintMode('full');
    revealAll(true);
    setTimeout(() => window.print(), 90);
  };

  const earnedMarks = computeEarnedMarks(paper, checkedRubrics, routeKey);
  const quizSummary = (() => {
    let gradableCount = 0;
    let answeredCount = 0;
    let checkedCount = 0;
    let correctCount = 0;
    for (const q of paper.questions) {
      for (const pt of q.parts) {
        const parsed = parsePaperPart(pt);
        if (parsed.kind === 'essay') continue;
        gradableCount += 1;
        const partKey = `${routeKey}::${q.no}-${pt.label}`;
        const resp = responses[partKey];
        if (String(resp || '').trim()) answeredCount += 1;
        if (checkedParts[partKey]) {
          checkedCount += 1;
          if (evaluatePaperPartAnswer(pt, resp).isCorrect) correctCount += 1;
        }
      }
    }
    return { gradableCount, answeredCount, checkedCount, correctCount };
  })();
  const subjectLabel = PAPER_SUBJECT_META[paper.subject]?.label || paper.subject;
  const info = formatPaperMeta(paper);
  const markWord = info.usesMarks ? (paper.lang === 'en' ? 'marks' : 'poin') : (paper.lang === 'en' ? 'points' : 'poin');
  const comp = competitionOfPaper(paper);
  const { prev: prevPaper, next: nextPaper, related: relatedPapers } = getRelatedPapers(paper, PUBLISHED_PAPER_MANIFEST);
  const relatedChapters = (paper.relatedChapterIds || [])
    .map((id) => findChapterIndex(id))
    .filter(Boolean);

  const facets = normalizePaperFacets(manifestEntry);
  const difficultyLabel = DIFFICULTY_BANDS.find((band) => band.id === facets.difficulty)?.label || facets.difficulty;
  const heroTags = facets.tags.slice(0, 4).map((id) => ({ id, label: tagLabel(id) }));
  const levelLabel = [facets.level, paper.grade ? `Kelas ${paper.grade}` : null].filter(Boolean).join(' · ');
  const paperYear = Number.isInteger(paper.year)
    ? paper.year
    : (Number.isInteger(manifestEntry.year) ? manifestEntry.year : null);
  const partIndex = buildPartIndex(paper, responses, checkedParts);
  const studyProgress = summarizePaperProgress(paper, responses, checkedParts);
  const gradableTotal = studyProgress.total - studyProgress.essay;
  const rubricPercent = paper.totalMarks > 0
    ? Math.min(100, Math.round((earnedMarks / paper.totalMarks) * 100))
    : 0;
  const nextPart = nextUnansweredPart(partIndex);
  const sharedTagPapers = relatedPapersBySharedTags(manifestEntry, PUBLISHED_PAPER_MANIFEST, 4);
  const showStudyIndex = partIndex.length > 6;

  const jumpToNextPart = () => {
    if (!nextPart || typeof document === 'undefined') return;
    const target = document.getElementById(nextPart.anchor);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof target.focus === 'function') target.focus({ preventScroll: true });
  };

  const canonicalPaperUrl = `${SITE_URL}${paperPath(paper)}`;

  const jumpTargets = paper.questions.length > 1
    ? paper.questions.map((q) => ({ label: String(q.no), href: `#soal-${q.no}`, key: `q-${q.no}` }))
    : (paper.questions[0]?.parts || []).map((pt) => ({
        label: String(pt.label),
        href: `#soal-${paper.questions[0].no}-${pt.label}`,
        key: `p-${pt.label}`
      }));

  return (
    <div className={`handbook-container seo-page ${printMode === 'exam' ? 'paper-print-exam-only' : ''}`} lang={paper.lang || 'id'}>
      {/* Header cetak resmi dengan QR Code pembahasan */}
      <div className="print-only-header" aria-hidden="true">
        <div>
          <div style={{ fontSize: '9pt', fontWeight: 700, color: '#B30C35', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            {ORGANIZATION.name} · {info.tag}
          </div>
          <div style={{ fontSize: '14pt', fontWeight: 800, color: '#12337A', marginTop: '2pt' }}>
            {paper.title}
          </div>
          <div style={{ fontSize: '9pt', color: '#475569', marginTop: '2pt' }}>
            {info.itemsLabel}{info.score ? ` · ${info.score}` : ''} · {printMode === 'exam' ? 'Lembar Soal' : 'Soal & Pembahasan'}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <QRCodeSVG value={canonicalPaperUrl} size={68} level="M" />
          <div style={{ fontSize: '7.5pt', color: '#334155', marginTop: '2pt' }}>Pindai QR: Kunci &amp; Pembahasan</div>
        </div>
      </div>

      <nav className="seo-breadcrumb no-print" aria-label="Navigasi">
        <Link to="/">Beranda</Link> › <Link to="/paket-soal">Paket Soal</Link> ›{' '}
        <Link to={subjectHubPath(paper.subject)}>{subjectLabel}</Link>
        {comp && <> › <Link to={comp.path}>{comp.label}</Link></>} › <span>{paper.title}</span>
      </nav>

      <section className="info-hero">
        <div className="paper-card-badges" style={{ marginBottom: '0.5rem' }}>
          <span className="badge badge-smp" title={subjectLabel}>{info.tag}</span>
          <span className="lang-pill" title="Bahasa soal" aria-label={`Bahasa soal: ${info.lang}`}>{info.lang}</span>
          <span className="badge badge-subtle">{info.itemsLabel}{info.score ? ` · ${info.score}` : ''}</span>
          {paperYear && <span className="paper-year-pill" title="Tahun paket">{paperYear}</span>}
          {levelLabel && <span className="paper-year-pill" title="Jenjang dan kelas">{levelLabel}</span>}
          <span className={`paper-difficulty-pill is-${facets.difficulty}`} title="Tingkat kesulitan">
            {difficultyLabel}
          </span>
          {heroTags.map((tag) => (
            <span key={tag.id} className="paper-topic-tag" title={`Topik: ${tag.label}`}>{tag.label}</span>
          ))}
          {completed && <span className="paper-status-pill is-done"><CheckCircle2 size={12} /> Selesai</span>}
        </div>

        <h1 style={{ marginBottom: '0.4rem' }}>{paper.title}</h1>
        <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem' }}>
          <MathText text={paper.instructions} />
        </p>

        <div className="no-print" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-royal" style={{ fontSize: '0.82rem' }} onClick={() => revealAll(true)}>
            <Eye size={14} /> Buka Semua Kunci &amp; Pembahasan
          </button>
          <button type="button" className="btn btn-outline" style={{ fontSize: '0.82rem' }} onClick={() => revealAll(false)}>
            <EyeOff size={14} /> Tutup Semua Pembahasan
          </button>
          <button type="button" className="btn btn-subtle" style={{ fontSize: '0.82rem' }} onClick={triggerPrintExam}>
            <Printer size={14} /> Cetak Soal + QR
          </button>
          <button type="button" className="btn btn-subtle" style={{ fontSize: '0.82rem' }} onClick={triggerPrintWithSolutions}>
            <Printer size={14} /> Cetak + Pembahasan
          </button>
          <button
            type="button"
            className={`btn ${bookmarked ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.82rem' }}
            onClick={handleToggleBookmark}
          >
            <Bookmark size={14} /> {bookmarked ? 'Tersimpan' : 'Simpan'}
          </button>
          <button
            type="button"
            className={`btn ${completed ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.82rem' }}
            onClick={handleToggleCompleted}
          >
            <CheckCircle2 size={14} /> {completed ? 'Sudah Selesai' : 'Tandai Selesai'}
          </button>
        </div>
      </section>

      <div className="paper-study-toolbar no-print" role="region" aria-label="Progres belajar paket soal">
        {gradableTotal > 0 ? (
          <>
            <div className="paper-study-stats">
              <span>Terjawab <strong>{studyProgress.answered}/{gradableTotal}</strong></span>
              <span>Diperiksa <strong>{studyProgress.checked}</strong></span>
              <span className="is-correct">Benar <strong>{studyProgress.correct}</strong></span>
              {studyProgress.incorrect > 0 && (
                <span className="is-incorrect">Salah <strong>{studyProgress.incorrect}</strong></span>
              )}
              {studyProgress.essay > 0 && <span>Esai <strong>{studyProgress.essay}</strong></span>}
              <span>Rubrik <strong>{earnedMarks}/{paper.totalMarks}</strong></span>
            </div>
            <div
              className="paper-study-progress"
              role="progressbar"
              aria-label="Progres menjawab soal"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={studyProgress.percent}
              aria-valuetext={`${studyProgress.answered} dari ${gradableTotal} soal terjawab`}
            >
              <span className="paper-study-progress-fill" style={{ width: `${studyProgress.percent}%` }} />
            </div>
            <button
              type="button"
              className="btn btn-royal paper-study-next"
              onClick={jumpToNextPart}
              disabled={!nextPart}
              title={nextPart ? `Lompat ke soal ${nextPart.questionNo}(${nextPart.label})` : 'Semua soal yang dapat dijawab sudah terisi'}
            >
              <ArrowRight size={14} aria-hidden="true" /> Berikutnya belum dijawab
            </button>
          </>
        ) : (
          <>
            <div className="paper-study-stats">
              <span>Esai <strong>{studyProgress.essay} bagian</strong></span>
              <span>Rubrik <strong>{earnedMarks}/{paper.totalMarks}</strong></span>
            </div>
            <div
              className="paper-study-progress"
              role="progressbar"
              aria-label="Progres rubrik mandiri"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={rubricPercent}
              aria-valuetext={`Skor rubrik ${earnedMarks} dari ${paper.totalMarks}`}
            >
              <span className="paper-study-progress-fill" style={{ width: `${rubricPercent}%` }} />
            </div>
          </>
        )}
      </div>

      {showStudyIndex && (
        <section className="paper-study-index no-print" aria-label="Daftar soal">
          <button
            type="button"
            className="paper-study-index-toggle"
            aria-expanded={indexOpen}
            aria-controls="paper-study-index-panel"
            onClick={() => setIndexOpen((open) => !open)}
          >
            <span className="paper-study-index-toggle-label">
              <ListChecks size={15} aria-hidden="true" /> Daftar soal ({partIndex.length})
            </span>
            {indexOpen ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
          <div className="paper-study-index-panel" id="paper-study-index-panel" hidden={!indexOpen}>
            <ol className="paper-study-index-list">
              {partIndex.map((entry) => {
                const meta = PART_STATUS_META[entry.status] || PART_STATUS_META.unanswered;
                const StatusIcon = meta.Icon;
                const itemLabel = `Soal ${entry.questionNo}${entry.label ? `(${entry.label})` : ''}`;
                return (
                  <li key={entry.key}>
                    <a
                      href={`#${entry.anchor}`}
                      className={`paper-study-index-link is-${entry.status}`}
                      title={`${itemLabel}: ${meta.label}`}
                    >
                      <span className="paper-study-index-number">{itemLabel}</span>
                      <span className="paper-study-index-status">
                        <StatusIcon size={13} aria-hidden="true" /> {meta.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {!showStudyIndex && jumpTargets.length >= 6 && (
        <nav className="paper-jump-rail no-print" aria-label="Lompat ke nomor soal">
          <span className="paper-jump-label">Lompat ke soal:</span>
          <div className="paper-jump-list">
            {jumpTargets.map((jt) => (
              <a key={jt.key} href={jt.href} className="paper-jump-chip">{jt.label}</a>
            ))}
          </div>
        </nav>
      )}

      {paper.constants?.length > 0 && (
        <div className="paper-constants-box">
          <div style={{ fontWeight: 700, color: 'var(--brand-navy)', fontSize: '0.88rem' }}>
            {paper.lang === 'en' ? 'Given Constants & Exact Values:' : 'Konstanta & Nilai Ketetapan:'}
          </div>
          <div className="paper-constants-list">
            {paper.constants.map((c, idx) => (
              <span key={idx}><MathText text={`$${c}$`} /></span>
            ))}
          </div>
        </div>
      )}

      {paper.questions.map((q) => (
        <article key={q.no} className="paper-question-card" id={`soal-${q.no}`} data-ai-question={q.no}>
          <div className="paper-question-head">
            <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--brand-navy)' }}>
              {q.no}. {q.title}
            </h2>
            <span className="badge badge-cat-pas">[{q.marks} {markWord}]</span>
          </div>

          <div style={{ fontSize: '0.96rem', lineHeight: 1.65, margin: '0.85em 0' }}>
            <MathText text={q.stem} />
          </div>

          {(q.figures || []).map((fig) => (
            <PaperFigure key={fig.src} fig={fig} />
          ))}

          <div>
            {q.parts.map((pt) => {
              const partKey = `${routeKey}::${q.no}-${pt.label}`;
              const showKey = Boolean(revealedKeys[partKey]);
              const showSol = Boolean(revealedSolutions[partKey]);
              const parsed = parsePaperPart(pt);
              const userVal = responses[partKey] || '';
              const isPartChecked = Boolean(checkedParts[partKey]);
              const evalResult = isPartChecked ? evaluatePaperPartAnswer(pt, userVal) : null;
              const isEn = paper.lang === 'en';
              return (
                <div key={pt.label} className="paper-part" id={`soal-${q.no}-${pt.label}`} tabIndex={-1}>
                  <div className="paper-part-head">
                    <div style={{ flex: 1 }}>
                      <strong>({pt.label})</strong> <MathText text={parsed.stemPrompt} />
                    </div>
                    <span className="badge badge-subtle" style={{ flexShrink: 0 }}>[{pt.marks}]</span>
                  </div>

                  {(pt.figures || []).map((fig) => (
                    <PaperFigure
                      key={fig.src}
                      fig={fig}
                      style={{ marginTop: '0.6rem', marginBottom: '0.6rem' }}
                    />
                  ))}

                  {parsed.kind === 'mcq' && (
                    <div className="paper-options-list" role="radiogroup" aria-label={`Pilihan soal ${q.no}-${pt.label}`}>
                      {parsed.options.map((opt) => {
                        const isChosen = userVal.toUpperCase() === opt.key;
                        let optClass = 'option-btn paper-option-btn allow-print';
                        if (isChosen) optClass += ' selected';
                        if (isPartChecked) {
                          if (opt.key === parsed.correctKey) optClass += ' correct';
                          else if (isChosen && opt.key !== parsed.correctKey) optClass += ' incorrect';
                        }
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            className={optClass}
                            aria-pressed={isChosen}
                            onClick={() => handleSelectMcq(partKey, opt.key)}
                          >
                            <span className="option-circle">{opt.key}</span>
                            <span style={{ flex: 1, textAlign: 'left' }}>
                              <MathText text={opt.text} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {parsed.kind === 'short_answer' && (
                    <>
                      <div className="paper-short-answer-row no-print">
                        <label htmlFor={`ans-${q.no}-${pt.label}`} className="paper-short-label">
                          {isEn ? 'Your answer:' : 'Jawaban Anda:'}
                        </label>
                        <input
                          id={`ans-${q.no}-${pt.label}`}
                          type="text"
                          className={`form-input paper-short-input ${
                            evalResult ? (evalResult.isCorrect ? 'is-correct' : 'is-incorrect') : ''
                          }`}
                          placeholder={isEn ? 'Type answer...' : 'Ketik jawaban...'}
                          value={userVal}
                          onChange={(e) => handleShortAnswerChange(partKey, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleCheckSinglePart(partKey);
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="btn btn-royal"
                          style={{ fontSize: '0.78rem', padding: '0.36rem 0.8rem' }}
                          disabled={!userVal.trim()}
                          onClick={() => handleCheckSinglePart(partKey)}
                        >
                          {isEn ? 'Check' : 'Periksa'}
                        </button>
                      </div>
                      <div className="print-only-answer-line" aria-hidden="true">
                        {isEn ? 'Answer:' : 'Jawaban:'}
                      </div>
                    </>
                  )}

                  {evalResult && (
                    <div className={`paper-answer-feedback no-print ${evalResult.isCorrect ? 'is-correct' : 'is-incorrect'}`}>
                      <CheckCircle2 size={14} />
                      {evalResult.isCorrect ? (
                        <span>{isEn ? 'Correct!' : 'Benar!'}</span>
                      ) : parsed.kind === 'mcq' ? (
                        <span>
                          {isEn
                            ? `Incorrect — Correct answer: ${parsed.correctKey}`
                            : `Kurang tepat — Kunci: ${parsed.correctKey}`}
                        </span>
                      ) : (
                        <span>
                          {isEn ? 'Not quite — Key: ' : 'Kurang tepat — Kunci: '}
                          <MathText text={pt.answer} />
                        </span>
                      )}
                    </div>
                  )}

                  <div className="paper-part-actions no-print">
                    {parsed.kind === 'mcq' && (
                      <button
                        type="button"
                        className="btn btn-royal"
                        style={{ fontSize: '0.78rem', padding: '0.28rem 0.65rem' }}
                        disabled={!userVal.trim()}
                        onClick={() => handleCheckSinglePart(partKey)}
                      >
                        <CheckCircle2 size={13} /> {isEn ? 'Check Answer' : 'Periksa Jawaban'}
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ fontSize: '0.78rem', padding: '0.28rem 0.65rem' }}
                      onClick={() => togglePartKey(partKey)}
                    >
                      <CheckCircle2 size={13} /> {showKey ? 'Tutup Kunci' : 'Lihat Kunci'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-subtle"
                      style={{ fontSize: '0.78rem', padding: '0.28rem 0.65rem' }}
                      onClick={() => togglePartSolution(partKey)}
                    >
                      <BookOpen size={13} /> {showSol ? 'Tutup Pembahasan + Rubrik' : 'Lihat Pembahasan + Rubrik'}
                    </button>
                    <a
                      href={buildCorrectionIssueUrl(paper, q, pt, ORGANIZATION.repoUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-subtle"
                      style={{ fontSize: '0.78rem', padding: '0.28rem 0.65rem', textDecoration: 'none' }}
                      title={paper.lang === 'en' ? 'Report an error or suggest an alternative solution on GitHub' : 'Laporkan koreksi kunci atau kirim solusi alternatif di GitHub'}
                    >
                      <Flag size={13} /> {paper.lang === 'en' ? 'Report Issue / Alt. Solution' : 'Laporkan Koreksi'}
                    </a>
                  </div>

                  {showKey && (
                    <div className="paper-reveal-box paper-reveal-key">
                      <strong>{paper.lang === 'en' ? 'Answer Key:' : 'Kunci Jawaban:'}</strong>{' '}
                      <MathText text={pt.answer} />
                    </div>
                  )}

                  {showSol && (
                    <div className="paper-reveal-box paper-reveal-solution">
                      <div className="paper-principle-box">
                        <strong>
                          {paper.lang === 'en'
                            ? (/fisika|physics/i.test(paper.subject) ? 'Physics Principle:' : 'Core Principle:')
                            : 'Prinsip Utama:'}
                        </strong>{' '}
                        <MathText text={pt.principle} />
                      </div>
                      <div style={{ marginBottom: '0.6rem' }}>
                        <MathText text={pt.solution} />
                      </div>
                      <div style={{ borderTop: '1px solid #CBD5E1', paddingTop: '0.5rem' }}>
                        <strong style={{ fontSize: '0.84rem', color: 'var(--brand-navy)' }}>
                          {paper.lang === 'en' ? `Marking Rubric [${pt.marks} ${markWord}]` : `Rubrik Penilaian Mandiri [${pt.marks} poin]`}
                        </strong>
                        <ul className="paper-rubric-list">
                          {(pt.rubric || []).map((r, idx) => {
                            const rKey = `${routeKey}::${q.no}-${pt.label}-${idx}`;
                            const checked = Boolean(checkedRubrics[rKey]);
                            return (
                              <li key={rKey} className="paper-rubric-item">
                                <input
                                  type="checkbox"
                                  id={`rub-${q.no}-${pt.label}-${idx}`}
                                  className="no-print"
                                  checked={checked}
                                  onChange={() => toggleRubricCheck(rKey)}
                                  style={{ marginTop: '0.22rem', cursor: 'pointer' }}
                                />
                                <label htmlFor={`rub-${q.no}-${pt.label}-${idx}`} style={{ cursor: 'pointer', display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                                  <span className="paper-rubric-code">{r.code}</span>
                                  <span><MathText text={r.text} /></span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>
      ))}

      {/* Self-Scoring Progress Bar */}
      <div className="paper-score-bar no-print">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.15rem', alignItems: 'center' }}>
          {quizSummary.gradableCount > 0 && (
            <div>
              <strong style={{ color: 'var(--brand-navy)' }}>
                {paper.lang === 'en' ? 'Quiz Score:' : 'Skor Jawaban:'}
              </strong>{' '}
              <span style={{ fontWeight: 800, color: 'var(--primary-blue)', fontSize: '1.02rem' }}>
                {quizSummary.checkedCount > 0
                  ? `${quizSummary.correctCount} / ${quizSummary.gradableCount} (${Math.round((quizSummary.correctCount / quizSummary.gradableCount) * 100)}%)`
                  : `${quizSummary.answeredCount} / ${quizSummary.gradableCount} ${paper.lang === 'en' ? 'answered' : 'terjawab'}`}
              </span>
            </div>
          )}
          <div>
            <strong style={{ color: 'var(--brand-navy)' }}>Skor Rubrik Mandiri:</strong>{' '}
            <span style={{ fontWeight: 800, color: 'var(--brand-crimson)', fontSize: '1.05rem' }}>
              {earnedMarks} / {paper.totalMarks}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {quizSummary.gradableCount > 0 && (
            <>
              <button
                type="button"
                className="btn btn-royal"
                style={{ fontSize: '0.78rem', padding: '0.32rem 0.75rem' }}
                onClick={handleCheckAllParts}
              >
                <CheckCircle2 size={13} /> {paper.lang === 'en' ? 'Check All Answers' : 'Periksa Semua Jawaban'}
              </button>
              {(quizSummary.answeredCount > 0 || quizSummary.checkedCount > 0) && (
                <button
                  type="button"
                  className="btn btn-subtle"
                  style={{ fontSize: '0.78rem', padding: '0.3rem 0.6rem' }}
                  onClick={handleResetResponses}
                >
                  <RotateCcw size={13} /> {paper.lang === 'en' ? 'Reset Answers' : 'Reset Jawaban'}
                </button>
              )}
            </>
          )}
          {earnedMarks > 0 && (
            <button
              type="button"
              className="btn btn-subtle"
              style={{ fontSize: '0.78rem', padding: '0.3rem 0.6rem' }}
              onClick={resetScore}
            >
              <RotateCcw size={13} /> Reset Skor Rubrik
            </button>
          )}
          {quizSummary.gradableCount === 0 && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Centang kotak [B1/M1/A1] pada pembahasan untuk menghitung skor (tersimpan otomatis).
            </span>
          )}
        </div>
      </div>

      {/* Navigasi Lintas Paket (Sebelumnya / Berikutnya) */}
      {(prevPaper || nextPaper) && (
        <nav className="paper-ladder-nav no-print" aria-label="Navigasi Paket Soal">
          {prevPaper ? (
            <Link to={paperPath(prevPaper)} className="paper-ladder-card">
              <span className="paper-ladder-dir"><ArrowLeft size={14} /> Paket Sebelumnya</span>
              <strong>{prevPaper.title}</strong>
            </Link>
          ) : <div />}
          {nextPaper && (
            <Link to={paperPath(nextPaper)} className="paper-ladder-card is-next">
              <span className="paper-ladder-dir">Paket Berikutnya <ArrowRight size={14} /></span>
              <strong>{nextPaper.title}</strong>
            </Link>
          )}
        </nav>
      )}

      {/* Paket Soal Terkait & Pusat Kompetisi */}
      {(relatedPapers.length > 0 || sharedTagPapers.length > 0 || comp) && (
        <aside className="info-card no-print" style={{ marginTop: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
            <h2 style={{ fontSize: '1.05rem', margin: 0 }}>Paket Soal Terkait</h2>
            {comp && (
              <Link to={comp.path} className="hub-more-link">
                <Trophy size={14} /> Semua paket {comp.label} <ArrowRight size={13} />
              </Link>
            )}
          </div>
          {relatedPapers.length > 0 && (
            <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
              {relatedPapers.map((rp) => {
                const rInfo = formatPaperMeta(rp);
                return (
                  <li key={rp.id} style={{ marginBottom: '0.25rem' }}>
                    <Link to={paperPath(rp)}>{rp.title}</Link>{' '}
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>({rInfo.itemsLabel} · {rInfo.lang})</span>
                  </li>
                );
              })}
            </ul>
          )}
          {sharedTagPapers.length > 0 && (
            <div className="paper-related-topics">
              <h3>Topik sama</h3>
              <ul className="paper-related-topics-list">
                {sharedTagPapers.map(({ paper: rp, sharedTags }) => (
                  <li key={rp.id}>
                    <Link to={paperPath(rp)}>{rp.title}</Link>{' '}
                    <span className="paper-related-shared-tags">
                      {sharedTags.slice(0, 4).map((tagId) => (
                        <span key={tagId} className="paper-topic-tag">{tagLabel(tagId)}</span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      )}

      {relatedChapters.length > 0 && (
        <aside className="info-card no-print" style={{ marginTop: '1.25rem' }}>
          <h2 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>Materi &amp; Bab Terkait di Buku Saku</h2>
          <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
            {relatedChapters.map((ch) => (
              <li key={ch.id}>
                <Link to={chapterPath(ch.grade, ch.id)}>
                  {ch.title} (Kelas {ch.grade})
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {getPaperFaqs(paper, info).length > 0 && (
        <section className="info-card seo-faq-box no-print" style={{ marginTop: '1.25rem' }} aria-label={paper.lang === 'en' ? 'Frequently Asked Questions' : 'Pertanyaan Umum'}>
          <h2 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>
            {paper.lang === 'en' ? 'Frequently Asked Questions' : 'Pertanyaan Umum'}
          </h2>
          <div className="seo-faq-grid">
            {getPaperFaqs(paper, info).map((f) => (
              <div key={f.question} className="seo-faq-item">
                <h3>{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="paper-source-line">
        <span>Sumber: <strong>{paper.source?.org || ORGANIZATION.name}</strong></span>
        <span className="no-print">
          <a href={`${paperPath(paper)}.md`}>.md</a> ·{' '}
          <a href="/datasets/paket-soal-index.json">Dataset</a>
        </span>
      </div>
    </div>
  );
}

export default PaperDetailPage;
