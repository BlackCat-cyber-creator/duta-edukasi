import {
  collection,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  onSnapshot
} from "firebase/firestore";
import { db } from "./config";

/**
 * Membersihkan objek dari nilai `undefined` agar aman disimpan di Firestore
 */
export function sanitizeForFirestore(obj) {
  if (obj === undefined) return null;
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeForFirestore);
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    clean[key] = value !== undefined ? sanitizeForFirestore(value) : null;
  }
  return clean;
}

function requireDb() {
  if (!db) throw new Error("Koneksi Firebase belum siap. Periksa internet lalu muat ulang halaman.");
  return db;
}

// ---------------------------------------------------------------------------
// 1. PR — quests/{questId}
// (Top-level agar link PR bisa dibuka murid tanpa login)
// ---------------------------------------------------------------------------

/** Dipakai murid saat membuka link PR. */
export async function getQuestByIdCloud(questId) {
  if (!questId || !db) return null;
  try {
    const snap = await getDoc(doc(db, "quests", questId));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (err) {
    console.error("Firestore getQuestByIdCloud error:", err);
    return null;
  }
}

/** Tandai PR sedang dikerjakan (murid mulai menjawab). */
export async function markQuestInProgressCloud(questId) {
  if (!questId || !db) return;
  try {
    await updateDoc(doc(db, "quests", questId), { status: "in_progress" });
  } catch (err) {
    console.warn("Firestore markQuestInProgressCloud error:", err);
  }
}

/**
 * Kumpulkan jawaban murid. Hanya field status/lastScore/submittedAt/answers yang
 * boleh diubah murid (lihat firestore.rules).
 * answers: { responses, results, correct, gradable }
 */
export async function submitQuestAnswersCloud(questId, { score, answers }) {
  const submittedAt = new Date().toISOString();
  await updateDoc(doc(requireDb(), "quests", questId), sanitizeForFirestore({
    status: "completed",
    lastScore: score,
    submittedAt,
    answers
  }));
  return submittedAt;
}

// ---------------------------------------------------------------------------
// 2. LAPORAN SOAL — reports/{reportId}
// Siapa pun boleh mengirim laporan (tanpa login); hanya guru allowlist (isLiveTeacher) yang bisa membaca.
// ---------------------------------------------------------------------------

/** payload dari buildReportPayload (src/utils/reports.js). */
export async function createReportCloud(payload) {
  if (!payload) throw new Error("Data laporan tidak lengkap");
  await addDoc(collection(requireDb(), "reports"), payload);
}

export function subscribeReports(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(collection(db, "reports"), (snapshot) => {
    onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  }, (err) => {
    console.error("Firestore subscribeReports error:", err);
    if (onError) onError(err);
  });
}

export async function deleteReportCloud(reportId) {
  if (!reportId) return;
  await deleteDoc(doc(requireDb(), "reports", reportId));
}
