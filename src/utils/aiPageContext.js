/**
 * Penyimpanan konteks halaman aktif secara malas (lazy) untuk Asisten Belajar AI.
 * Konten soal/materi hanya dibaca saat pelajar mengirim pesan ke Asisten AI,
 * dan hanya menyertakan judul, topik, serta cuplikan soal (tanpa kunci/pembahasan).
 */
let activePageContext = null;

export function setActiveAiPageContext(ctx) {
  if (!ctx || typeof ctx.path !== 'string' || !ctx.path.trim()) return;
  activePageContext = {
    path: ctx.path.trim(),
    kind: ctx.kind || '',
    title: String(ctx.title || '').trim(),
    subject: String(ctx.subject || '').trim(),
    topic: String(ctx.topic || '').trim(),
    getExcerpt: typeof ctx.getExcerpt === 'function' ? ctx.getExcerpt : null
  };
}

export function clearActiveAiPageContext(expectedPath) {
  if (!activePageContext) return;
  if (!expectedPath || activePageContext.path === expectedPath) {
    activePageContext = null;
  }
}

export function getActiveAiPageContext(currentPath = '') {
  if (!activePageContext) return {};
  if (currentPath && activePageContext.path !== currentPath) return {};
  let pageExcerpt = '';
  if (activePageContext.getExcerpt) {
    try {
      pageExcerpt = String(activePageContext.getExcerpt() || '').replace(/\s+/g, ' ').trim().slice(0, 1600);
    } catch {
      pageExcerpt = '';
    }
  }
  return {
    ...(activePageContext.title ? { pageTitle: activePageContext.title } : {}),
    ...(activePageContext.subject ? { pageSubject: activePageContext.subject } : {}),
    ...(activePageContext.topic ? { pageTopic: activePageContext.topic } : {}),
    ...(pageExcerpt ? { pageExcerpt } : {})
  };
}
