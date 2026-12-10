import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Video,
  Copy,
  Check,
  MessageCircle,
  PhoneCall,
  Trash2,
  PowerOff,
  Loader2,
  LogOut,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  LIVE_ROOM_STATUS_FILTERS,
  LIVE_SOAL_SHORTCUTS,
  TEACHER_ROOM_HISTORY_LIMIT,
  buildRoomUrl,
  buildWhatsappInviteUrl,
  filterLiveRooms,
  formatLiveRoomDateTime,
  formatLiveRoomDuration,
  getDeletableEndedRooms,
  isLiveTeacherEmail,
  isValidEmail,
  normalizeEmail
} from '../../utils/liveConfig';
import {
  createLiveRoom,
  deleteLiveRoom,
  endLiveRoom,
  ringLiveRoom,
  subscribeTeacherRooms
} from '../../firebase/liveRooms';
import '../../styles/13-live-classroom.css';

const LOBBY_META = {
  title: 'Ruang Kelas Privat | Duta e-dukasi',
  description: 'Ruang kelas daring privat terjadwal Duta e-dukasi.',
  path: '/kelas',
  noindex: true
};

function LoginCard({ auth }) {
  const [tab, setTab] = useState('login');
  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    const res = await auth.loginGoogle();
    setBusy(false);
    if (!res.success) setError(res.error || 'Gagal masuk dengan Google.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const res =
      tab === 'login'
        ? await auth.login(emailInput, passInput)
        : await auth.register(emailInput, passInput, name || emailInput.split('@')[0]);
    setBusy(false);
    if (!res.success) setError(res.error || 'Gagal masuk.');
  };

  return (
    <div className="live-lobby-shell" style={{ maxWidth: 480 }}>
      <section className="info-card">
        <h1 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Ruang Kelas Privat</h1>
        <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
          Masuk menggunakan akun yang terdaftar untuk melanjutkan ke sesi bimbingan privat.
        </p>

        <button type="button" className="btn-google-signin" onClick={handleGoogle} disabled={busy}>
          <span>Lanjutkan dengan Google</span>
        </button>

        <div className="account-divider">
          <span>atau gunakan email</span>
        </div>

        <div className="nav-pill-group" role="tablist" style={{ marginBottom: '0.9rem' }}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            className={`nav-pill ${tab === 'login' ? 'active' : ''}`}
            onClick={() => {
              setTab('login');
              setError('');
            }}
          >
            Masuk
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'register'}
            className={`nav-pill ${tab === 'register' ? 'active' : ''}`}
            onClick={() => {
              setTab('register');
              setError('');
            }}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="account-form">
          {tab === 'register' && (
            <label className="account-field">
              <span>Nama</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
              />
            </label>
          )}
          <label className="account-field">
            <span>Email</span>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="nama@email.com"
            />
          </label>
          <label className="account-field">
            <span>Kata Sandi</span>
            <input
              type="password"
              required
              minLength={6}
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Minimal 6 karakter"
            />
          </label>

          {error && <p className="account-error">{error}</p>}

          <button type="submit" className="btn btn-royal" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>
            {busy ? 'Memproses...' : tab === 'login' ? 'Masuk' : 'Buat Akun'}
          </button>
        </form>

        <div style={{ marginTop: '1rem', fontSize: '0.82rem', textAlign: 'center' }}>
          <Link to="/">Kembali ke Beranda Duta e-dukasi</Link>
        </div>
      </section>
    </div>
  );
}

export function LiveClassroomLobby() {
  useDocumentMeta(LOBBY_META);
  const auth = useAuth();
  const navigate = useNavigate();

  const isTeacher = auth.isAuthenticated && isLiveTeacherEmail(auth.email);

  const [studentEmail, setStudentEmail] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [topic, setTopic] = useState('');
  const [initialPath, setInitialPath] = useState('/paket-soal');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  const [rooms, setRooms] = useState([]);
  const [copiedId, setCopiedId] = useState('');
  const [statusFilter, setStatusFilter] = useState('semua');
  const [roomLimit, setRoomLimit] = useState(TEACHER_ROOM_HISTORY_LIMIT);
  const [busyAction, setBusyAction] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    if (!isTeacher || !auth.uid) {
      return undefined;
    }
    return subscribeTeacherRooms(
      auth.uid,
      (list) => {
        setRooms(list);
      },
      () => {
        setActionError('Gagal memuat daftar ruang kelas. Periksa koneksi lalu muat ulang halaman.');
      },
      { maxRooms: roomLimit }
    );
  }, [isTeacher, auth.uid, roomLimit]);

  const visibleRooms = isTeacher && auth.uid ? filterLiveRooms(rooms, statusFilter) : [];
  const roomCounts = {
    semua: rooms.length,
    aktif: filterLiveRooms(rooms, 'aktif').length,
    selesai: filterLiveRooms(rooms, 'selesai').length
  };
  const endedRooms = getDeletableEndedRooms(rooms);
  const historyCapped = roomLimit !== null && rooms.length >= roomLimit;

  if (auth.isLoading) {
    return (
      <div className="live-lobby-shell">
        <div className="route-fallback" role="status" style={{ minHeight: '45vh' }}>
          <Loader2 size={32} className="spinner route-fallback-icon" />
          <span>Memeriksa sesi akun...</span>
        </div>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return <LoginCard auth={auth} />;
  }

  if (!isTeacher) {
    return (
      <div className="live-lobby-shell" style={{ maxWidth: 560 }}>
        <section className="info-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
          <ShieldAlert size={36} style={{ color: 'var(--brand-navy)', marginBottom: '0.6rem' }} />
          <h1 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>Sesi Kelas Privat Terjadwal</h1>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.1rem' }}>
            Anda masuk sebagai <strong>{auth.email}</strong>. Halaman ini hanya untuk membuat ruang kelas pengajar.
            Jika Anda diundang belajar online, silakan buka tautan undangan khusus yang dikirimkan oleh pengajar Anda.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-royal">
              Ke Portal Materi
            </Link>
            <Link to="/akun" className="btn btn-outline">
              Akun Saya
            </Link>
            <button type="button" className="btn btn-outline" onClick={auth.logout}>
              <LogOut size={14} /> Ganti Akun
            </button>
          </div>
        </section>
      </div>
    );
  }

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!isValidEmail(studentEmail)) {
      setFormError('Masukkan alamat email murid yang valid (mis. murid@gmail.com).');
      return;
    }
    if (normalizeEmail(studentEmail) === normalizeEmail(auth.email)) {
      setFormError('Email murid tidak boleh sama dengan email pengajar.');
      return;
    }

    setCreating(true);
    try {
      const room = await createLiveRoom({
        teacherUid: auth.uid,
        teacherEmail: auth.email,
        teacherName: auth.displayName || 'Jevon Naldo',
        studentEmail,
        studentName,
        studentPhone,
        topic,
        initialPath
      });
      navigate(`/kelas/${encodeURIComponent(room.id)}`);
    } catch (err) {
      setFormError(err?.message || 'Gagal membuat ruang kelas.');
    } finally {
      setCreating(false);
    }
  };

  const runRoomAction = async (key, action) => {
    if (busyAction) return;
    setBusyAction(key);
    setActionError('');
    setActionNotice('');
    try {
      await action();
    } catch (err) {
      setActionError(err?.message || 'Aksi gagal. Periksa koneksi lalu coba lagi.');
    } finally {
      setBusyAction('');
    }
  };

  const handleCopy = async (roomId) => {
    if (busyAction) return;
    setBusyAction(`copy:${roomId}`);
    setActionError('');
    setActionNotice('');
    const url = buildRoomUrl(roomId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(roomId);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      window.prompt('Salin link kelas privat:', url);
    } finally {
      setBusyAction('');
    }
  };

  const handleRingRoom = (room) => {
    runRoomAction(`ring:${room.id}`, async () => {
      await ringLiveRoom(room.id);
      setActionNotice('Panggilan ulang dikirim ke murid.');
    });
  };

  const handleEndRoom = (room) => {
    const label = room.studentName || room.studentEmail || 'ini';
    if (!window.confirm(`Akhiri sesi kelas ${label}? Murid akan keluar dari ruang kelas.`)) return;
    runRoomAction(`end:${room.id}`, async () => {
      await endLiveRoom(room.id);
      setActionNotice('Sesi kelas diakhiri.');
    });
  };

  const handleDeleteRoom = (room) => {
    const label = room.studentName || room.studentEmail || 'ini';
    if (!window.confirm(`Hapus riwayat kelas ${label}? Tindakan ini tidak dapat dibatalkan.`)) return;
    runRoomAction(`delete:${room.id}`, async () => {
      await deleteLiveRoom(room.id);
      setActionNotice('Riwayat kelas dihapus.');
    });
  };

  const handleDeleteEndedRooms = () => {
    const ended = getDeletableEndedRooms(rooms);
    if (ended.length === 0) return;
    const partialNote = historyCapped
      ? ' Hanya riwayat yang sudah dimuat yang akan dihapus; klik "Tampilkan semua riwayat" lebih dulu untuk menghapus seluruhnya.'
      : '';
    if (
      !window.confirm(
        `Hapus ${ended.length} riwayat kelas selesai?${partialNote} Tindakan ini tidak dapat dibatalkan.`
      )
    ) {
      return;
    }
    runRoomAction('bulk-delete', async () => {
      let failed = 0;
      for (const room of ended) {
        try {
          await deleteLiveRoom(room.id);
        } catch {
          failed += 1;
        }
      }
      if (failed > 0) {
        setActionError(
          `${failed} dari ${ended.length} riwayat gagal dihapus. Periksa koneksi lalu coba lagi.`
        );
      } else {
        setActionNotice(`${ended.length} riwayat kelas selesai dihapus.`);
      }
    });
  };

  const handleShowAllRooms = () => {
    if (
      !window.confirm(
        'Muat seluruh riwayat ruang? Tindakan ini membaca lebih banyak dokumen Firestore.'
      )
    ) {
      return;
    }
    setActionError('');
    setActionNotice('');
    setRoomLimit(null);
  };

  return (
    <div className="live-lobby-shell">
      <header className="live-lobby-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>Duta Live — Kelas Privat</h1>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Pengajar: <strong>{auth.email}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link to="/akun" className="btn btn-outline" style={{ fontSize: '0.82rem' }}>
            Akun Belajar
          </Link>
          <Link to="/" className="btn btn-outline" style={{ fontSize: '0.82rem' }}>
            Portal Utama
          </Link>
          <button type="button" className="btn btn-outline" onClick={auth.logout} style={{ fontSize: '0.82rem' }}>
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </header>

      <div className="live-lobby-grid">
        <section className="info-card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Panggil / Buat Kelas Baru</h2>
          <form onSubmit={handleCreateRoom} className="live-form-stack">
            <label className="account-field">
              <span>Email Murid</span>
              <input
                type="email"
                required
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                placeholder="contoh.murid@gmail.com"
              />
            </label>

            <label className="account-field">
              <span>Nama Murid (Opsional)</span>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Nadia"
              />
            </label>

            <label className="account-field">
              <span>No. WhatsApp (Opsional)</span>
              <input
                type="tel"
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                placeholder="0812..."
              />
            </label>

            <label className="account-field">
              <span>Topik Sesi (Opsional)</span>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Contoh: OSN Matematika — Geometri"
              />
            </label>

            <label className="account-field">
              <span>Halaman Soal Awal</span>
              <select
                value={initialPath}
                onChange={(e) => setInitialPath(e.target.value)}
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  padding: '0.52rem 0.65rem',
                  fontSize: '0.9rem',
                  background: '#FFFFFF'
                }}
              >
                {LIVE_SOAL_SHORTCUTS.map((sc) => (
                  <option key={sc.path} value={sc.path}>
                    {sc.label} ({sc.path})
                  </option>
                ))}
              </select>
            </label>

            {formError && <p className="account-error">{formError}</p>}

            <button
              type="submit"
              className="btn btn-royal"
              disabled={creating}
              style={{ justifyContent: 'center', marginTop: '0.2rem' }}
            >
              <Video size={16} />
              <span>{creating ? 'Menyiapkan Ruang...' : 'Mulai & Panggil Murid'}</span>
            </button>
          </form>
        </section>

        <section className="info-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.6rem',
              flexWrap: 'wrap',
              marginBottom: '0.65rem'
            }}
          >
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Ruang Aktif &amp; Riwayat</h2>
            {endedRooms.length > 0 && (
              <button
                type="button"
                className="btn btn-outline"
                style={{ fontSize: '0.76rem', padding: '0.35rem 0.65rem', color: 'var(--status-brick)' }}
                onClick={handleDeleteEndedRooms}
                disabled={Boolean(busyAction)}
              >
                <Trash2 size={13} />
                {busyAction === 'bulk-delete'
                  ? 'Menghapus...'
                  : `Hapus Semua Riwayat Selesai (${endedRooms.length})`}
              </button>
            )}
          </div>

          <div className="nav-pill-group" role="tablist" style={{ marginBottom: '0.75rem' }}>
            {LIVE_ROOM_STATUS_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === f.id}
                className={`nav-pill ${statusFilter === f.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(f.id)}
              >
                {f.label} ({roomCounts[f.id] || 0})
              </button>
            ))}
          </div>

          {actionError && (
            <p className="account-error" role="alert">
              {actionError}
            </p>
          )}
          {actionNotice && (
            <p
              role="status"
              style={{ margin: '0 0 0.65rem', color: 'var(--status-emerald)', fontSize: '0.82rem' }}
            >
              {actionNotice}
            </p>
          )}

          {historyCapped && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.6rem',
                flexWrap: 'wrap',
                marginBottom: '0.75rem',
                padding: '0.55rem 0.65rem',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-subtle, #F8FAFC)',
                fontSize: '0.78rem',
                color: 'var(--text-muted)'
              }}
            >
              <span>Maksimal {roomLimit} ruang dimuat demi hemat kuota baca Firestore.</span>
              <button
                type="button"
                className="btn btn-outline"
                style={{ fontSize: '0.76rem', padding: '0.3rem 0.6rem' }}
                onClick={handleShowAllRooms}
                disabled={Boolean(busyAction)}
              >
                Tampilkan semua riwayat
              </button>
            </div>
          )}

          {rooms.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Belum ada ruang kelas. Masukkan email murid di sebelah kiri untuk memulai panggilan pertama.
            </p>
          ) : visibleRooms.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              {statusFilter === 'aktif'
                ? 'Tidak ada ruang aktif saat ini.'
                : statusFilter === 'selesai'
                  ? 'Belum ada riwayat kelas yang selesai.'
                  : 'Belum ada ruang kelas pada filter ini.'}
            </p>
          ) : (
            <ul className="live-room-list">
              {visibleRooms.map((r) => {
                const roomUrl = buildRoomUrl(r.id);
                const waUrl = buildWhatsappInviteUrl({
                  roomUrl,
                  studentName: r.studentName,
                  studentEmail: r.studentEmail,
                  topic: r.topic,
                  phone: r.studentPhone
                });
                const statusLabel =
                  r.status === 'ringing' ? 'Memanggil' : r.status === 'active' ? 'Berlangsung' : 'Selesai';
                const statusClass =
                  r.status === 'ringing' ? 'is-ringing' : r.status === 'active' ? 'is-active' : 'is-ended';
                const createdLabel = formatLiveRoomDateTime(r.createdAt);
                const endedLabel = formatLiveRoomDateTime(r.endedAt);
                const durationLabel = formatLiveRoomDuration(r);
                const actionPending = Boolean(busyAction);

                return (
                  <li key={r.id} className="live-room-item">
                    <div className="live-room-item-top">
                      <div>
                        <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                          {r.studentName || r.studentEmail}
                        </strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {r.studentEmail}
                          {r.topic ? ` · ${r.topic}` : ''}
                        </div>
                        {createdLabel && (
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                            Dibuat {createdLabel}
                            {r.status === 'ended' && endedLabel ? ` · Selesai ${endedLabel}` : ''}
                            {r.status === 'ended' && durationLabel ? ` · Durasi ${durationLabel}` : ''}
                          </div>
                        )}
                      </div>
                      <span className={`live-status-pill ${statusClass}`}>{statusLabel}</span>
                    </div>

                    <div className="live-room-actions">
                      {r.status !== 'ended' && (
                        <>
                          <button
                            type="button"
                            className="btn btn-royal"
                            style={{ fontSize: '0.76rem', padding: '0.35rem 0.65rem' }}
                            onClick={() => navigate(`/kelas/${encodeURIComponent(r.id)}`)}
                            disabled={actionPending}
                          >
                            <ArrowRight size={13} /> Masuk
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ fontSize: '0.76rem', padding: '0.35rem 0.65rem' }}
                            onClick={() => handleCopy(r.id)}
                            disabled={actionPending}
                          >
                            {copiedId === r.id ? <Check size={13} /> : <Copy size={13} />}
                            {copiedId === r.id ? 'Disalin' : 'Salin Link'}
                          </button>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                            style={{
                              fontSize: '0.76rem',
                              padding: '0.35rem 0.65rem',
                              textDecoration: 'none',
                              pointerEvents: actionPending ? 'none' : 'auto',
                              opacity: actionPending ? 0.55 : 1
                            }}
                            aria-disabled={actionPending}
                          >
                            <MessageCircle size={13} /> WhatsApp
                          </a>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ fontSize: '0.76rem', padding: '0.35rem 0.65rem' }}
                            onClick={() => handleRingRoom(r)}
                            disabled={actionPending}
                            title="Bunyikan panggilan ulang jika murid sedang membuka website"
                          >
                            <PhoneCall size={13} />
                            {busyAction === `ring:${r.id}` ? 'Memanggil...' : 'Panggil Ulang'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{
                              fontSize: '0.76rem',
                              padding: '0.35rem 0.65rem',
                              color: 'var(--status-brick)'
                            }}
                            onClick={() => handleEndRoom(r)}
                            disabled={actionPending}
                          >
                            <PowerOff size={13} />
                            {busyAction === `end:${r.id}` ? 'Mengakhiri...' : 'Akhiri'}
                          </button>
                        </>
                      )}
                      {r.status === 'ended' && (
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{
                            fontSize: '0.76rem',
                            padding: '0.35rem 0.65rem',
                            color: 'var(--status-brick)'
                          }}
                          onClick={() => handleDeleteRoom(r)}
                          disabled={actionPending}
                        >
                          <Trash2 size={13} />
                          {busyAction === `delete:${r.id}` ? 'Menghapus...' : 'Hapus Riwayat'}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
