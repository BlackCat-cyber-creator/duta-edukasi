/**
 * Kirim URL yang berubah/baru ke IndexNow (Bing, Yandex, Naver, Seznam, Yep)
 * secara inkremental (streaming GET untuk <= 10 URL, chunked POST untuk > 10 URL)
 * agar tidak memicu peringatan "Avoid IndexNow Batch Mode" di Bing Webmaster Tools.
 *
 * Pemakaian:
 *   npm run indexnow
 *   node scripts/ping-indexnow.mjs --url=/matematika/kelas-11/bab3-statistika-bivariat
 *   node scripts/ping-indexnow.mjs --since=2026-12-20
 *   node scripts/ping-indexnow.mjs --seed-state
 *   node scripts/ping-indexnow.mjs --all
 */
import { parseIndexNowArgs, submitIndexNow } from './submit-search-engines.mjs';

const opts = parseIndexNowArgs(process.argv.slice(2));

try {
  const result = await submitIndexNow(opts);
  if (result.seeded) {
    console.log(`IndexNow state di-seed: ${result.tracked} URL (${result.source}).`);
  } else if (result.skipped) {
    console.log(`IndexNow dilewati: 0 URL berubah (${result.source}).`);
  } else if (result.dryRun) {
    console.log(`IndexNow dry-run (${result.mode}, reason=${result.reason}): ${result.count} URL (${result.source}).`);
  } else {
    const modeLabel = result.mode === 'streaming' ? 'streaming GET' : `chunked POST (${result.chunks} batch)`;
    console.log(`Mengirim ${result.count} URL ke IndexNow [${modeLabel}, reason=${result.reason}]...`);
    console.log(`IndexNow status: ${result.status} OK`);
  }
} catch (err) {
  console.error(err?.message || err);
  process.exit(1);
}
