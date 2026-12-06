import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  MonitorOff,
  BookOpen,
  PenTool,
  LayoutGrid,
  Copy,
  Check,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  Settings,
  PhoneOff,
  PanelRightClose,
  PanelRightOpen,
  Send,
  Loader2,
  ShieldAlert,
  LogOut,
  Volume2
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  DEFAULT_QUALITY_MODE,
  buildRoomUrl,
  buildWhatsappInviteUrl,
  formatCallDuration,
  formatDataBytes,
  formatKbps,
  isLiveTeacherEmail,
  normalizeEmail,
  sanitizeLivePath
} from '../../utils/liveConfig';
import {
  addLiveSyncEvent,
  endLiveRoom,
  ringLiveRoom,
  subscribeLiveRoom,
  subscribeLiveSyncEvents,
  updateLiveRoom
} from '../../firebase/liveRooms';
import {
  LiveRtcSession,
  acquireLocalMedia,
  enumerateMediaDevices,
  fetchIceConfiguration,
  requestSingleTrack
} from '../../utils/liveRtc';
import { LiveWhiteboard } from './LiveWhiteboard';
import { LiveSoalPanel } from './LiveSoalPanel';
import '../../styles/13-live-classroom.css';

const ROOM_META = {
  title: 'Sesi Kelas Privat | Duta e-dukasi',
  description: 'Sesi bimbingan daring privat 1-on-1 Duta e-dukasi.',
  path: '',
  noindex: true
};

function useAudioLevel(stream, active, enabled = true, rev = 0) {
  const [rawLevel, setRawLevel] = useState(0);

  useEffect(() => {
    if (!active || !enabled || !stream || typeof window === 'undefined') return undefined;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return undefined;

    const audioTracks = stream.getAudioTracks?.() || [];
    if (audioTracks.length === 0 || audioTracks.every((t) => t.readyState !== 'live')) {
      return undefined;
    }

    let ctx = null;
    let timer = null;
    let resumeHandler = null;
    try {
      ctx = new AudioCtx();
      const tryResume = () => {
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      };
      tryResume();
      resumeHandler = tryResume;
      document.addEventListener('pointerdown', resumeHandler, { passive: true });
      document.addEventListener('keydown', resumeHandler, { passive: true });

      const source = ctx.createMediaStreamSource(new MediaStream([audioTracks[0]]));
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      timer = setInterval(() => {
        if (!analyser) return;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        const scaled = Math.min(100, Math.round(rms * 580));
        setRawLevel(scaled < 3 ? 0 : scaled);
      }, 100);
    } catch {
      return undefined;
    }

    return () => {
      if (timer) clearInterval(timer);
      if (resumeHandler) {
        document.removeEventListener('pointerdown', resumeHandler);
        document.removeEventListener('keydown', resumeHandler);
      }
      if (ctx) ctx.close().catch(() => {});
    };
  }, [stream, active, enabled, rev]);

  return active && enabled ? rawLevel : 0;
}

function VoiceBars({ level }) {
  const weights = [0.45, 0.95, 0.7, 0.4];
  const isHot = level > 10;
  return (
    <span className="live-voice-bars" aria-hidden="true">
      {weights.map((w, idx) => {
        const h = level > 2 ? Math.max(3, Math.min(12, Math.round(3 + (level / 100) * 9 * w))) : 3;
        return (
          <span
            key={idx}
            className={`live-voice-bar ${isHot ? 'is-hot' : ''}`}
            style={{ height: `${h}px` }}
          />
        );
      })}
    </span>
  );
}

function RoomLoginCard({ auth }) {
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
        <h1 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Masuk ke Sesi Kelas Privat</h1>
        <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
          Gunakan akun Google atau email yang didaftarkan oleh pengajar Anda untuk bergabung.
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
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="account-form">
          {tab === 'register' && (
            <label className="account-field">
              <span>Nama Lengkap</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Anda" />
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
            {busy ? 'Memproses...' : tab === 'login' ? 'Masuk & Buka Kelas' : 'Daftar & Buka Kelas'}
          </button>
        </form>
      </section>
    </div>
  );
}

export function LiveClassroomRoom() {
  useDocumentMeta(ROOM_META);
  const { roomId } = useParams();
  const navigate = useNavigate();
  const auth = useAuth();

  const [room, setRoom] = useState(null);
  const [loadedRoomKey, setLoadedRoomKey] = useState('');
  const [roomError, setRoomError] = useState('');

  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [mediaWarning, setMediaWarning] = useState('');
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);

  const [devices, setDevices] = useState({ cameras: [], microphones: [] });
  const [selectedCamId, setSelectedCamId] = useState('');
  const [selectedMicId, setSelectedMicId] = useState('');
  const [showDevices, setShowDevices] = useState(false);

  const [iceProvider, setIceProvider] = useState('stun-only');
  const [connState, setConnState] = useState('new');
  const [dcOpen, setDcOpen] = useState(false);
  const [cloudSyncReady, setCloudSyncReady] = useState(false);
  const [netStats, setNetStats] = useState({
    totalBytes: 0,
    totalKbps: 0,
    rttMs: null,
    packetLossPct: 0,
    transportType: '...',
    videoWidth: 0,
    videoHeight: 0,
    videoFps: 0
  });
  const [remoteMedia, setRemoteMedia] = useState({ micOn: true, camOn: true, screenSharing: false, hasAudioTrack: true });
  const [audioPlayBlocked, setAudioPlayBlocked] = useState(false);
  const [localStreamState, setLocalStreamState] = useState(null);
  const [localMediaRev, setLocalMediaRev] = useState(0);
  const [statsLevels, setStatsLevels] = useState({ local: 0, remote: 0 });

  const [workspaceMode, setWorkspaceMode] = useState('soal'); // 'soal' | 'whiteboard' | 'video'
  const [soalPath, setSoalPath] = useState('/paket-soal');
  const [allowStudentDraw, setAllowStudentDraw] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showTeacherExitMenu, setShowTeacherExitMenu] = useState(false);

  const [elapsedSec, setElapsedSec] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  const localStreamRef = useRef(null);
  const screenStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const sessionRef = useRef(null);
  const roomRef = useRef(null);
  const joinedRef = useRef(false);
  const mediaInitPromiseRef = useRef(null);
  const localVideoDemandRef = useRef('thumb');
  const soalPathRef = useRef(soalPath);
  const lastAppliedDocModeRef = useRef('');
  const micOnRef = useRef(micOn);
  const camOnRef = useRef(camOn);
  const screenSharingRef = useRef(screenSharing);
  const workspaceModeRef = useRef(workspaceMode);
  const allowStudentDrawRef = useRef(allowStudentDraw);
  const dcOpenRef = useRef(false);
  const selectedMicIdRef = useRef(selectedMicId);
  const audioRecoveringRef = useRef(false);
  const lastAudioRecoveryAtRef = useRef(0);
  const lastPersistedMediaSigRef = useRef('');
  const recoverLocalAudioRef = useRef(null);
  const connStateRef = useRef('new');
  const remoteMediaRef = useRef({ micOn: true, camOn: true, screenSharing: false, hasAudioTrack: true });
  const hiddenAtRef = useRef(0);
  const fgAudioKickRef = useRef(false);
  const fgResumeTimerRef = useRef(null);
  const lastAudioBytesRef = useRef(0);
  const audioStallSecRef = useRef(0);
  const lastZombieReconnectAtRef = useRef(0);
  const rebindRemoteAudioRef = useRef(null);

  const [clientId] = useState(() => `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`);
  const clientIdRef = useRef(clientId);
  const seenSyncEventIdsRef = useRef(new Set());
  const seenChatIdsRef = useRef(new Set());
  const pendingSyncOpsRef = useRef([]);
  const syncFlushTimerRef = useRef(null);
  const statsTickRef = useRef(0);

  const prejoinVideoRef = useRef(null);
  const remoteAudioRef = useRef(null);
  const dockLocalVideoRef = useRef(null);
  const dockRemoteVideoRef = useRef(null);
  const stageRemoteVideoRef = useRef(null);
  const stagePipVideoRef = useRef(null);

  const whiteboardRef = useRef(null);
  const soalRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    roomRef.current = room;
  }, [room]);

  useEffect(() => {
    joinedRef.current = joined;
  }, [joined]);

  useEffect(() => {
    soalPathRef.current = soalPath;
  }, [soalPath]);

  useEffect(() => {
    micOnRef.current = micOn;
  }, [micOn]);

  useEffect(() => {
    camOnRef.current = camOn;
  }, [camOn]);

  useEffect(() => {
    screenSharingRef.current = screenSharing;
  }, [screenSharing]);

  useEffect(() => {
    workspaceModeRef.current = workspaceMode;
  }, [workspaceMode]);

  useEffect(() => {
    allowStudentDrawRef.current = allowStudentDraw;
  }, [allowStudentDraw]);

  useEffect(() => {
    dcOpenRef.current = dcOpen;
  }, [dcOpen]);

  useEffect(() => {
    selectedMicIdRef.current = selectedMicId;
  }, [selectedMicId]);

  useEffect(() => {
    connStateRef.current = connState;
  }, [connState]);

  useEffect(() => {
    remoteMediaRef.current = remoteMedia;
  }, [remoteMedia]);

  const roomLoading = Boolean(auth.isAuthenticated && roomId && loadedRoomKey !== roomId);

  const isTeacher = Boolean(
    auth.isAuthenticated &&
      room &&
      (normalizeEmail(auth.email) === normalizeEmail(room.teacherEmail) || isLiveTeacherEmail(auth.email))
  );
  const isInvitedStudent = Boolean(
    auth.isAuthenticated && room && normalizeEmail(auth.email) === normalizeEmail(room.studentEmail)
  );
  const isAuthorized = Boolean(room && (isTeacher || isInvitedStudent));

  // Subscribe dokumen room di Firestore
  useEffect(() => {
    if (!auth.isAuthenticated || !roomId) {
      return undefined;
    }
    const unsub = subscribeLiveRoom(
      roomId,
      (docData) => {
        setLoadedRoomKey(roomId);
        setRoomError('');
        setRoom(docData);
        if (docData?.sharedPath) {
          const safePath = sanitizeLivePath(docData.sharedPath, '/paket-soal');
          if (!joinedRef.current || (safePath !== soalPathRef.current && docData.sharedPathBy !== clientIdRef.current)) {
            setSoalPath(safePath);
          }
        }
        if (
          docData?.workspaceMode &&
          ['soal', 'whiteboard', 'video'].includes(docData.workspaceMode) &&
          docData.workspaceMode !== lastAppliedDocModeRef.current
        ) {
          lastAppliedDocModeRef.current = docData.workspaceMode;
          if (docData.workspaceModeBy !== clientIdRef.current) {
            setWorkspaceMode(docData.workspaceMode);
          }
        }
        if (typeof docData?.allowStudentDraw === 'boolean') {
          setAllowStudentDraw(docData.allowStudentDraw);
        }
        if (sessionRef.current && docData) {
          sessionRef.current.handleRoomSnapshot(docData).catch(() => {});
        }
      },
      (err) => {
        setLoadedRoomKey(roomId);
        setRoomError(
          err?.code === 'permission-denied'
            ? 'Akun Anda tidak memiliki akses ke ruang kelas ini.'
            : 'Gagal memuat ruang kelas.'
        );
      }
    );
    return () => unsub();
  }, [auth.isAuthenticated, roomId]);

  const isRoomEnded = room?.status === 'ended';

  const flushSyncOps = useCallback(() => {
    if (syncFlushTimerRef.current) {
      clearTimeout(syncFlushTimerRef.current);
      syncFlushTimerRef.current = null;
    }
    if (!roomId || pendingSyncOpsRef.current.length === 0) return;
    const ops = pendingSyncOpsRef.current.splice(0, pendingSyncOpsRef.current.length);
    addLiveSyncEvent(roomId, {
      clientId: clientIdRef.current,
      ops
    }).catch(() => {});
  }, [roomId]);

  const queuePersistSyncOp = useCallback(
    (op, { immediate = false } = {}) => {
      if (!op || !roomId) return;
      pendingSyncOpsRef.current.push(op);
      const p2pReady = dcOpenRef.current;
      const maxBatch = p2pReady ? 25 : 10;
      const delayMs = p2pReady ? 2500 : 500;
      if (immediate || pendingSyncOpsRef.current.length >= maxBatch) {
        flushSyncOps();
        return;
      }
      if (!syncFlushTimerRef.current) {
        syncFlushTimerRef.current = setTimeout(flushSyncOps, delayMs);
      }
    },
    [roomId, flushSyncOps]
  );

  const persistMediaStateIfChanged = useCallback(
    (payload) => {
      if (!payload) return;
      const sig = `${payload.micOn}|${payload.camOn}|${payload.screenSharing}|${payload.hasAudioTrack}`;
      if (sig === lastPersistedMediaSigRef.current) return;
      lastPersistedMediaSigRef.current = sig;
      queuePersistSyncOp(payload, { immediate: true });
    },
    [queuePersistSyncOp]
  );

  // Subscribe syncEvents Firestore agar whiteboard, coretan soal, dan chat selalu tersinkron meski P2P putus
  useEffect(() => {
    if (!joined || !isAuthorized || isRoomEnded || !roomId) {
      return undefined;
    }
    const seenIds = seenSyncEventIdsRef.current;
    const unsub = subscribeLiveSyncEvents(
      roomId,
      (events) => {
        setCloudSyncReady(true);
        for (const ev of events) {
          if (!ev?.id || seenIds.has(ev.id)) continue;
          seenIds.add(ev.id);
          if (ev.clientId === clientIdRef.current) continue;

          const ops = Array.isArray(ev.ops) ? ev.ops : ev.op ? [ev.op] : [];
          for (const op of ops) {
            if (!op || typeof op !== 'object') continue;
            if (op.type === 'media-state') {
              const myRole = isTeacher ? 'teacher' : 'student';
              if (op.senderRole && op.senderRole === myRole) continue;
              setRemoteMedia((prev) => ({
                micOn: typeof op.micOn === 'boolean' ? op.micOn : prev.micOn,
                camOn: typeof op.camOn === 'boolean' ? op.camOn : prev.camOn,
                screenSharing:
                  typeof op.screenSharing === 'boolean' ? op.screenSharing : prev.screenSharing,
                hasAudioTrack:
                  typeof op.hasAudioTrack === 'boolean' ? op.hasAudioTrack : prev.hasAudioTrack
              }));
              continue;
            }
            if (op.type?.startsWith('wb-')) {
              whiteboardRef.current?.handleRemoteMessage(op);
            } else if (op.type?.startsWith('soal-draw-')) {
              soalRef.current?.handleRemoteMessage(op);
            } else if (op.type === 'chat' && op.text && op.id && !seenChatIdsRef.current.has(op.id)) {
              seenChatIdsRef.current.add(op.id);
              setChatMessages((prev) => [...prev.slice(-80), op]);
            }
          }
        }
      },
      () => {}
    );
    return () => {
      unsub();
      seenIds.clear();
    };
  }, [joined, isAuthorized, isRoomEnded, roomId, isTeacher]);

  const analyserLocalAudio = useAudioLevel(localStreamState, !joined && !isRoomEnded, micOn, localMediaRev);
  const localAudioLevel = micOn ? (joined ? statsLevels.local : analyserLocalAudio) : 0;
  const remoteAudioLevel = remoteMedia.micOn && joined ? statsLevels.remote : 0;

  useEffect(() => {
    if (!joined) return undefined;
    const timer = setInterval(async () => {
      const s = await sessionRef.current?.getSessionStats();
      if (!s) return;
      setStatsLevels({ local: s.localLevel, remote: s.remoteLevel });
      statsTickRef.current += 1;
      if (statsTickRef.current % 4 === 0) {
        setNetStats({
          totalBytes: s.totalBytes,
          totalKbps: s.totalKbps,
          rttMs: s.rttMs,
          packetLossPct: s.packetLossPct,
          transportType: s.transportType,
          videoWidth: s.videoWidth,
          videoHeight: s.videoHeight,
          videoFps: s.videoFps
        });
        if (
          micOnRef.current &&
          !localStreamRef.current?.getAudioTracks?.().some((t) => t.readyState === 'live')
        ) {
          recoverLocalAudioRef.current?.();
        }
        const audioEl = remoteAudioRef.current;
        const remStream = remoteStreamRef.current;
        if (audioEl && remStream?.getAudioTracks?.().some((t) => t.readyState === 'live')) {
          if (audioEl.srcObject !== remStream) {
            audioEl.srcObject = remStream;
          }
          if (audioEl.paused || audioEl.muted) {
            audioEl.muted = false;
            audioEl.volume = 1;
            const p = audioEl.play?.();
            if (p && typeof p.then === 'function') {
              p.then(() => setAudioPlayBlocked(false)).catch(() => setAudioPlayBlocked(true));
            }
          }
        }
        const isVisible = typeof document === 'undefined' || document.visibilityState === 'visible';
        if (
          connStateRef.current === 'connected' &&
          remoteMediaRef.current.micOn &&
          remoteMediaRef.current.hasAudioTrack !== false &&
          isVisible
        ) {
          if (s.audioBytesReceived > lastAudioBytesRef.current) {
            lastAudioBytesRef.current = s.audioBytesReceived;
            audioStallSecRef.current = 0;
          } else {
            if (s.audioBytesReceived < lastAudioBytesRef.current) {
              lastAudioBytesRef.current = s.audioBytesReceived;
            }
            audioStallSecRef.current += 1;
            if (audioStallSecRef.current === 4) {
              rebindRemoteAudioRef.current?.();
            }
            if (audioStallSecRef.current >= 8) {
              const now = Date.now();
              if (now - lastZombieReconnectAtRef.current >= 30000) {
                lastZombieReconnectAtRef.current = now;
                audioStallSecRef.current = 0;
                sessionRef.current?.requestFullReconnect({ forceFreshTurn: false }).catch(() => {});
              }
            }
          }
        } else {
          audioStallSecRef.current = 0;
          lastAudioBytesRef.current = s.audioBytesReceived || 0;
        }
      }
    }, 250);
    return () => clearInterval(timer);
  }, [joined]);

  // Siapkan preview kamera & daftar perangkat sebelum masuk
  useEffect(() => {
    if (!isAuthorized || isRoomEnded || joined) return undefined;
    if (localStreamRef.current?.getTracks?.().some((t) => t.readyState === 'live')) {
      if (prejoinVideoRef.current && prejoinVideoRef.current.srcObject !== localStreamRef.current) {
        prejoinVideoRef.current.srcObject = localStreamRef.current;
        prejoinVideoRef.current.play?.()?.catch?.(() => {});
      }
      return undefined;
    }

    let cancelled = false;
    const promise = acquireLocalMedia({
      video: true,
      audio: true,
      qualityMode: DEFAULT_QUALITY_MODE
    });
    mediaInitPromiseRef.current = promise;

    promise.then(async ({ stream, hasAudio, hasVideo, warning }) => {
      if (mediaInitPromiseRef.current === promise) mediaInitPromiseRef.current = null;
      if (cancelled) {
        stream?.getTracks().forEach((t) => t.stop());
        return;
      }
      localStreamRef.current = stream;
      setLocalStreamState(stream);
      setLocalMediaRev((v) => v + 1);
      setMicOn(hasAudio);
      setCamOn(hasVideo);
      if (warning) setMediaWarning(warning);
      if (prejoinVideoRef.current) {
        prejoinVideoRef.current.srcObject = stream;
        prejoinVideoRef.current.play?.()?.catch?.(() => {});
      }
      const devList = await enumerateMediaDevices();
      if (!cancelled) {
        setDevices(devList);
        const vTrack = stream?.getVideoTracks()[0];
        const aTrack = stream?.getAudioTracks()[0];
        if (vTrack?.getSettings()?.deviceId) setSelectedCamId(vTrack.getSettings().deviceId);
        if (aTrack?.getSettings()?.deviceId) setSelectedMicId(aTrack.getSettings().deviceId);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthorized, isRoomEnded, joined]);

  // Sinkronkan srcObject video & audio persisten ke elemen aktif setiap ganti layout/mode
  const attachStreams = useCallback(() => {
    const localDisplay = screenStreamRef.current || localStreamRef.current;
    const remote = remoteStreamRef.current;

    const bind = (el, stream) => {
      if (!el) return;
      if (el.srcObject !== (stream || null)) {
        el.srcObject = stream || null;
      }
      if (stream && stream.getTracks().length > 0 && el.paused) {
        el.play?.()?.catch?.(() => {});
      }
    };

    bind(dockLocalVideoRef.current, localDisplay);
    bind(stagePipVideoRef.current, localDisplay);
    bind(dockRemoteVideoRef.current, remote);
    bind(stageRemoteVideoRef.current, remote);

    const audioEl = remoteAudioRef.current;
    if (audioEl) {
      if (audioEl.srcObject !== (remote || null)) {
        audioEl.srcObject = remote || null;
      }
      if (remote && remote.getAudioTracks().length > 0) {
        audioEl.muted = false;
        audioEl.volume = 1;
        const p = audioEl.play?.();
        if (p && typeof p.then === 'function') {
          p.then(() => setAudioPlayBlocked(false)).catch(() => setAudioPlayBlocked(true));
        }
      }
    }
  }, []);

  useEffect(() => {
    if (joined) attachStreams();
  }, [joined, workspaceMode, dockCollapsed, screenSharing, attachStreams]);

  const rebindRemoteAudioElement = useCallback(() => {
    const audioEl = remoteAudioRef.current;
    const remote = remoteStreamRef.current;
    if (!audioEl || !remote || !remote.getAudioTracks?.().some((t) => t.readyState === 'live')) {
      return;
    }
    try {
      audioEl.pause?.();
      audioEl.srcObject = null;
      audioEl.srcObject = remote;
      audioEl.muted = false;
      audioEl.volume = 1;
      const p = audioEl.play?.();
      if (p && typeof p.then === 'function') {
        p.then(() => setAudioPlayBlocked(false)).catch(() => setAudioPlayBlocked(true));
      } else {
        setAudioPlayBlocked(false);
      }
    } catch {
      setAudioPlayBlocked(true);
    }
  }, []);

  useEffect(() => {
    rebindRemoteAudioRef.current = rebindRemoteAudioElement;
  }, [rebindRemoteAudioElement]);

  const recoverLocalAudio = useCallback(async () => {
    if (!joinedRef.current || !micOnRef.current || !sessionRef.current || audioRecoveringRef.current) {
      return;
    }
    if (localStreamRef.current?.getAudioTracks?.().some((t) => t.readyState === 'live')) {
      return;
    }
    const now = Date.now();
    if (now - lastAudioRecoveryAtRef.current < 4000) return;
    lastAudioRecoveryAtRef.current = now;
    audioRecoveringRef.current = true;
    try {
      let { track } = await requestSingleTrack('audio', selectedMicIdRef.current, DEFAULT_QUALITY_MODE);
      if (!track && selectedMicIdRef.current) {
        ({ track } = await requestSingleTrack('audio', '', DEFAULT_QUALITY_MODE));
      }
      if (!track) return;
      if (!joinedRef.current || !sessionRef.current) {
        track.stop();
        return;
      }
      track.enabled = micOnRef.current;
      let target = localStreamRef.current;
      if (!target) {
        target = new MediaStream();
        localStreamRef.current = target;
      }
      target.getAudioTracks().forEach((old) => {
        if (old !== track) {
          old.onended = null;
          target.removeTrack(old);
          old.stop?.();
        }
      });
      target.addTrack(track);
      setLocalStreamState(target);
      setLocalMediaRev((v) => v + 1);
      await sessionRef.current.attachTrack(track);
      const newDeviceId = track.getSettings?.()?.deviceId;
      if (newDeviceId) setSelectedMicId(newDeviceId);
      attachStreams();
      setMediaWarning('');
      enumerateMediaDevices().then(setDevices).catch(() => {});
    } finally {
      audioRecoveringRef.current = false;
    }
  }, [attachStreams]);

  useEffect(() => {
    recoverLocalAudioRef.current = recoverLocalAudio;
  }, [recoverLocalAudio]);

  useEffect(() => {
    if (!joined || typeof navigator === 'undefined' || !navigator.mediaDevices?.addEventListener) {
      return undefined;
    }
    const handleDeviceChange = () => {
      enumerateMediaDevices().then(setDevices).catch(() => {});
      if (
        micOnRef.current &&
        !localStreamRef.current?.getAudioTracks?.().some((t) => t.readyState === 'live')
      ) {
        recoverLocalAudioRef.current?.();
      }
    };
    navigator.mediaDevices.addEventListener('devicechange', handleDeviceChange);
    return () => navigator.mediaDevices.removeEventListener('devicechange', handleDeviceChange);
  }, [joined]);

  // Pulihkan AudioFocus & koneksi WebRTC saat murid keluar-masuk browser di Android (background -> foreground)
  useEffect(() => {
    if (!joined || typeof document === 'undefined') return undefined;

    const handleResume = (forceFromPageShow = false) => {
      if (!forceFromPageShow && document.visibilityState !== 'visible') {
        hiddenAtRef.current = Date.now();
        return;
      }
      if (!forceFromPageShow && !hiddenAtRef.current) return;

      const hiddenMs = hiddenAtRef.current ? Date.now() - hiddenAtRef.current : 0;
      hiddenAtRef.current = 0;
      fgAudioKickRef.current = true;
      rebindRemoteAudioRef.current?.();

      if (
        micOnRef.current &&
        !localStreamRef.current?.getAudioTracks?.().some((t) => t.readyState === 'live')
      ) {
        recoverLocalAudioRef.current?.();
      }

      if (fgResumeTimerRef.current) clearTimeout(fgResumeTimerRef.current);
      fgResumeTimerRef.current = setTimeout(() => {
        fgResumeTimerRef.current = null;
        rebindRemoteAudioRef.current?.();
        const session = sessionRef.current;
        if (!session || !joinedRef.current) return;
        const st = session.pc?.connectionState;
        const ist = session.pc?.iceConnectionState;
        const dcReady = session.dc?.readyState === 'open';
        const healthy = (st === 'connected' || ist === 'connected' || ist === 'completed') && dcReady;
        if (!healthy) {
          if (hiddenMs >= 10000 || st === 'failed' || st === 'closed' || !session.pc) {
            session.requestFullReconnect({ forceFreshTurn: false }).catch(() => {});
          } else {
            session.restartIce({ forceFreshTurn: false }).catch(() => {});
          }
        }
      }, 600);
    };

    const onVisibilityChange = () => handleResume(false);
    const onPageShow = (event) => {
      if (event?.persisted) handleResume(true);
    };
    const onFirstPointerKick = () => {
      if (!fgAudioKickRef.current) return;
      fgAudioKickRef.current = false;
      rebindRemoteAudioRef.current?.();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (typeof window !== 'undefined') {
      window.addEventListener('pageshow', onPageShow);
    }
    document.addEventListener('pointerdown', onFirstPointerKick, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (typeof window !== 'undefined') {
        window.removeEventListener('pageshow', onPageShow);
      }
      document.removeEventListener('pointerdown', onFirstPointerKick);
      if (fgResumeTimerRef.current) {
        clearTimeout(fgResumeTimerRef.current);
        fgResumeTimerRef.current = null;
      }
    };
  }, [joined]);

  // Timer durasi sesi
  useEffect(() => {
    if (!joined) return undefined;
    const id = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [joined]);

  // Screen Wake Lock agar layar tablet/HP murid tidak mati saat belajar 90-120 menit
  useEffect(() => {
    if (!joined || typeof navigator === 'undefined' || !navigator.wakeLock?.request) return undefined;
    let sentinel = null;
    let active = true;

    const acquireLock = async () => {
      try {
        if (active && document.visibilityState === 'visible') {
          sentinel = await navigator.wakeLock.request('screen');
        }
      } catch {
        // Abaikan jika browser menolak wake lock
      }
    };

    acquireLock();
    const onVis = () => {
      if (document.visibilityState === 'visible') acquireLock();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVis);
      if (sentinel) {
        sentinel.release().catch(() => {});
      }
    };
  }, [joined]);

  // Bersihkan seluruh media & sesi saat keluar halaman
  useEffect(() => {
    return () => {
      flushSyncOps();
      sessionRef.current?.destroy();
      sessionRef.current = null;
      screenStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [flushSyncOps]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const sendData = useCallback((payload) => {
    return sessionRef.current?.sendData(payload) || false;
  }, []);

  const localVideoDemand = workspaceMode === 'video' ? 'stage' : dockCollapsed ? 'none' : 'thumb';
  useEffect(() => {
    localVideoDemandRef.current = localVideoDemand;
    if (joined && dcOpen) {
      sendData({ type: 'video-demand', level: localVideoDemand });
    }
  }, [joined, dcOpen, localVideoDemand, sendData]);

  const handleJoinCall = async () => {
    if (!room || joining) return;
    setJoining(true);
    try {
      if (mediaInitPromiseRef.current && !localStreamRef.current) {
        const res = await mediaInitPromiseRef.current.catch(() => null);
        if (res?.stream && !localStreamRef.current) {
          localStreamRef.current = res.stream;
          setLocalStreamState(res.stream);
          setMicOn(res.hasAudio);
          setCamOn(res.hasVideo);
        }
      }

      let localStream = localStreamRef.current;
      if (!localStream || localStream.getTracks().length === 0) {
        const res = await acquireLocalMedia({
          video: camOn,
          audio: true,
          qualityMode: DEFAULT_QUALITY_MODE
        });
        localStream = res.stream;
        localStreamRef.current = localStream;
        setLocalStreamState(localStream);
        setLocalMediaRev((v) => v + 1);
        setMicOn(res.hasAudio);
        setCamOn(res.hasVideo);
        if (res.warning) setMediaWarning(res.warning);
      } else if (!localStream.getAudioTracks().some((t) => t.readyState === 'live')) {
        const { track } = await requestSingleTrack('audio', selectedMicId, DEFAULT_QUALITY_MODE);
        if (track) {
          localStream.addTrack(track);
          setMicOn(true);
          setLocalMediaRev((v) => v + 1);
        }
      }

      const finalHasAudio = localStream?.getAudioTracks().some((t) => t.readyState === 'live');
      const finalHasVideo = localStream?.getVideoTracks().some((t) => t.readyState === 'live');
      const effectiveMicOn = Boolean(finalHasAudio && micOn);
      const effectiveCamOn = Boolean(finalHasVideo && camOn);

      localStream?.getAudioTracks().forEach((t) => {
        t.enabled = effectiveMicOn;
      });
      if (!effectiveCamOn) {
        localStream?.getVideoTracks().forEach((t) => {
          localStream.removeTrack(t);
          t.stop();
        });
      } else {
        localStream?.getVideoTracks().forEach((t) => {
          t.enabled = true;
        });
      }
      setMicOn(effectiveMicOn);
      setCamOn(effectiveCamOn);

      const iceConfig = await fetchIceConfiguration(auth.getIdToken, room.id);
      setIceProvider(iceConfig.provider);

      const session = new LiveRtcSession({
        roomId: room.id,
        role: isTeacher ? 'teacher' : 'student',
        iceServers: iceConfig.iceServers,
        localStream,
        studentUid: auth.uid,
        initialStudentJoinedAt: roomRef.current?.studentJoinedAt || null,
        initialStudentReconnectAt: roomRef.current?.studentReconnectAt || null,
        qualityMode: DEFAULT_QUALITY_MODE,
        onRemoteStream: (stream) => {
          remoteStreamRef.current = stream;
          attachStreams();
        },
        onLocalTrackEnded: (kind) => {
          if (kind === 'audio') {
            recoverLocalAudioRef.current?.();
          }
        },
        onConnectionState: (state) => {
          connStateRef.current = state;
          setConnState(state);
        },
        onIceRefreshNeeded: async () => {
          const fresh = await fetchIceConfiguration(() => auth.getIdToken(true), room.id);
          setIceProvider(fresh.provider);
          return fresh.iceServers;
        },
        onReconnected: () => {
          const hasAudioNow = Boolean(localStreamRef.current?.getAudioTracks().some((t) => t.readyState === 'live'));
          const payload = {
            type: 'media-state',
            senderRole: isTeacher ? 'teacher' : 'student',
            micOn: micOnRef.current && hasAudioNow,
            camOn: camOnRef.current,
            screenSharing: screenSharingRef.current,
            hasAudioTrack: hasAudioNow
          };
          session.sendData(payload);
          persistMediaStateIfChanged(payload);
          session.sendData({ type: 'video-demand', level: localVideoDemandRef.current });
          if (isTeacher) {
            session.sendData({ type: 'wb-permission', allowStudentDraw: allowStudentDrawRef.current });
            session.sendData({ type: 'mode-change', mode: workspaceModeRef.current });
            whiteboardRef.current?.sendFullSync();
            soalRef.current?.sendCurrentSync();
          }
        },
        onDataChannelState: (state) => {
          const open = state === 'open';
          dcOpenRef.current = open;
          setDcOpen(open);
          if (!open && pendingSyncOpsRef.current.length > 0) {
            flushSyncOps();
          }
          if (open) {
            const hasAudioNow = Boolean(localStreamRef.current?.getAudioTracks().some((t) => t.readyState === 'live'));
            const payload = {
              type: 'media-state',
              senderRole: isTeacher ? 'teacher' : 'student',
              micOn: micOnRef.current && hasAudioNow,
              camOn: camOnRef.current,
              screenSharing: screenSharingRef.current,
              hasAudioTrack: hasAudioNow
            };
            session.sendData(payload);
            persistMediaStateIfChanged(payload);
            session.sendData({ type: 'video-demand', level: localVideoDemandRef.current });
            if (isTeacher) {
              session.sendData({ type: 'wb-permission', allowStudentDraw: allowStudentDrawRef.current });
              session.sendData({ type: 'mode-change', mode: workspaceModeRef.current });
              whiteboardRef.current?.sendFullSync();
              soalRef.current?.sendCurrentSync();
            } else {
              session.sendData({ type: 'wb-sync-request' });
            }
          }
        },
        onDataMessage: (msg) => {
          if (!msg || typeof msg !== 'object') return;
          if (msg.type === 'video-demand' && msg.level) {
            sessionRef.current?.setRemoteVideoDemand(msg.level).catch(() => {});
            return;
          }
          if (msg.type === 'mode-change' && ['soal', 'whiteboard', 'video'].includes(msg.mode)) {
            lastAppliedDocModeRef.current = msg.mode;
            setWorkspaceMode(msg.mode);
            if (msg.mode === 'soal' && typeof requestAnimationFrame === 'function') {
              requestAnimationFrame(() => soalRef.current?.restoreScroll());
            }
            return;
          }
          if (msg.type === 'wb-permission') {
            setAllowStudentDraw(Boolean(msg.allowStudentDraw));
            return;
          }
          if (msg.type === 'media-state') {
            setRemoteMedia((prev) => ({
              micOn: typeof msg.micOn === 'boolean' ? msg.micOn : prev.micOn,
              camOn: typeof msg.camOn === 'boolean' ? msg.camOn : prev.camOn,
              screenSharing:
                typeof msg.screenSharing === 'boolean' ? msg.screenSharing : prev.screenSharing,
              hasAudioTrack:
                typeof msg.hasAudioTrack === 'boolean' ? msg.hasAudioTrack : prev.hasAudioTrack
            }));
            if (msg.screenSharing === true) {
              setWorkspaceMode('video');
            }
            return;
          }
          if (msg.type === 'chat' && msg.text) {
            if (msg.id && seenChatIdsRef.current.has(msg.id)) return;
            if (msg.id) seenChatIdsRef.current.add(msg.id);
            setChatMessages((prev) => [...prev.slice(-80), msg]);
            return;
          }
          if (msg.type?.startsWith('wb-')) {
            whiteboardRef.current?.handleRemoteMessage(msg);
            return;
          }
          if (msg.type?.startsWith('soal-')) {
            soalRef.current?.handleRemoteMessage(msg);
          }
        },
        onError: (errMsg) => setMediaWarning(errMsg)
      });

      sessionRef.current = session;
      micOnRef.current = effectiveMicOn;
      camOnRef.current = effectiveCamOn;
      setJoined(true);
      persistMediaStateIfChanged({
        type: 'media-state',
        senderRole: isTeacher ? 'teacher' : 'student',
        micOn: effectiveMicOn,
        camOn: effectiveCamOn,
        screenSharing: screenSharingRef.current,
        hasAudioTrack: Boolean(finalHasAudio)
      });

      if (isTeacher) {
        const latestRoom = roomRef.current || room;
        const epoch = latestRoom.offer ? Math.max(1, Number(latestRoom.callEpoch || 1)) + 1 : 1;
        await session.startTeacherCall({ epoch });
      } else {
        const hadPreviousAnsweredSession = Boolean(
          roomRef.current?.studentJoinedAt && roomRef.current?.answer
        );
        await session.announceStudentJoined();
        if (roomRef.current?.offer && !hadPreviousAnsweredSession) {
          await session.handleRoomSnapshot(roomRef.current);
        }
      }
    } catch (err) {
      setMediaWarning(err?.message || 'Gagal memulai koneksi panggilan.');
    } finally {
      setJoining(false);
    }
  };

  const bindPrejoinPreview = useCallback((stream) => {
    const el = prejoinVideoRef.current;
    if (!el) return;
    el.srcObject = stream || null;
    el.play?.()?.catch?.(() => {});
  }, []);

  const retryAcquireMedia = useCallback(async () => {
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    const res = await acquireLocalMedia({
      video: true,
      audio: true,
      qualityMode: DEFAULT_QUALITY_MODE
    });
    localStreamRef.current = res.stream;
    setLocalStreamState(res.stream);
    setLocalMediaRev((v) => v + 1);
    setMicOn(res.hasAudio);
    setCamOn(res.hasVideo);
    setMediaWarning(res.warning || '');
    if (sessionRef.current && res.stream) {
      for (const t of res.stream.getTracks()) {
        await sessionRef.current.attachTrack(t);
      }
      attachStreams();
    } else {
      bindPrejoinPreview(res.stream);
    }
    const devList = await enumerateMediaDevices();
    setDevices(devList);
  }, [attachStreams, bindPrejoinPreview]);

  const ensureTrack = useCallback(
    async (kind) => {
      const stream = localStreamRef.current;
      const existing =
        kind === 'video' ? stream?.getVideoTracks?.()[0] : stream?.getAudioTracks?.()[0];
      if (existing && existing.readyState === 'live') return existing;

      const { track, error } = await requestSingleTrack(
        kind,
        kind === 'video' ? selectedCamId : selectedMicId,
        DEFAULT_QUALITY_MODE
      );
      if (!track) {
        setMediaWarning(error);
        return null;
      }
      let target = localStreamRef.current;
      if (!target) {
        target = new MediaStream();
        localStreamRef.current = target;
      }
      if (existing) target.removeTrack(existing);
      target.addTrack(track);
      setLocalStreamState(target);
      setLocalMediaRev((v) => v + 1);
      if (sessionRef.current) {
        await sessionRef.current.attachTrack(track);
        attachStreams();
      } else {
        bindPrejoinPreview(target);
      }
      setMediaWarning('');
      enumerateMediaDevices().then(setDevices).catch(() => {});
      return track;
    },
    [selectedCamId, selectedMicId, attachStreams, bindPrejoinPreview]
  );

  const toggleMic = useCallback(async () => {
    const next = !micOn;
    if (next) {
      const track = await ensureTrack('audio');
      if (!track) {
        setMicOn(false);
        return;
      }
      track.enabled = true;
    }
    micOnRef.current = next;
    setMicOn(next);
    if (sessionRef.current) {
      sessionRef.current.setMicEnabled(next);
      const hasAudioNow = Boolean(localStreamRef.current?.getAudioTracks().some((t) => t.readyState === 'live'));
      queuePersistSyncOp(
        {
          type: 'media-state',
          senderRole: isTeacher ? 'teacher' : 'student',
          micOn: next,
          hasAudioTrack: hasAudioNow
        },
        { immediate: true }
      );
    } else {
      localStreamRef.current?.getAudioTracks().forEach((t) => {
        t.enabled = next;
      });
    }
  }, [micOn, ensureTrack, isTeacher, queuePersistSyncOp]);

  const toggleCam = useCallback(async () => {
    const next = !camOn;
    if (next) {
      const track = await ensureTrack('video');
      if (!track) {
        camOnRef.current = false;
        setCamOn(false);
        return;
      }
      track.enabled = true;
      camOnRef.current = true;
      setCamOn(true);
      if (sessionRef.current) {
        await sessionRef.current.setCamEnabled(true);
        queuePersistSyncOp(
          { type: 'media-state', senderRole: isTeacher ? 'teacher' : 'student', camOn: true },
          { immediate: true }
        );
      }
      return;
    }

    camOnRef.current = false;
    setCamOn(false);
    if (sessionRef.current) {
      await sessionRef.current.setCamEnabled(false);
      queuePersistSyncOp(
        { type: 'media-state', senderRole: isTeacher ? 'teacher' : 'student', camOn: false },
        { immediate: true }
      );
      setLocalMediaRev((v) => v + 1);
    } else {
      localStreamRef.current?.getVideoTracks().forEach((t) => {
        localStreamRef.current.removeTrack(t);
        t.stop();
      });
      if (prejoinVideoRef.current) {
        prejoinVideoRef.current.srcObject = null;
      }
      setLocalMediaRev((v) => v + 1);
    }
  }, [camOn, ensureTrack, isTeacher, queuePersistSyncOp]);

  const toggleScreenShare = async () => {
    const session = sessionRef.current;
    if (!session) return;
    if (screenSharing) {
      await session.stopScreenShare();
      screenStreamRef.current = null;
      screenSharingRef.current = false;
      setScreenSharing(false);
      queuePersistSyncOp(
        { type: 'media-state', senderRole: isTeacher ? 'teacher' : 'student', screenSharing: false },
        { immediate: true }
      );
      attachStreams();
      return;
    }
    try {
      const sStream = await session.startScreenShare(() => {
        screenStreamRef.current = null;
        screenSharingRef.current = false;
        setScreenSharing(false);
        queuePersistSyncOp(
          { type: 'media-state', senderRole: isTeacher ? 'teacher' : 'student', screenSharing: false },
          { immediate: true }
        );
        attachStreams();
      });
      screenStreamRef.current = sStream;
      screenSharingRef.current = true;
      setScreenSharing(true);
      workspaceModeRef.current = 'video';
      setWorkspaceMode('video');
      sendData({ type: 'mode-change', mode: 'video' });
      queuePersistSyncOp(
        { type: 'media-state', senderRole: isTeacher ? 'teacher' : 'student', screenSharing: true },
        { immediate: true }
      );
      attachStreams();
    } catch (err) {
      setMediaWarning(err?.message || 'Berbagi layar dibatalkan.');
    }
  };

  // Pintasan keyboard Zoom: M (Mic), V (Kamera)
  useEffect(() => {
    if (!joined) return undefined;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'm' || e.key === 'M') toggleMic();
      if (e.key === 'v' || e.key === 'V') toggleCam();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [joined, toggleMic, toggleCam]);

  const handleModeSwitch = (mode) => {
    lastAppliedDocModeRef.current = mode;
    setWorkspaceMode(mode);
    sendData({ type: 'mode-change', mode });
    if (room?.id) {
      updateLiveRoom(room.id, {
        workspaceMode: mode,
        workspaceModeBy: clientIdRef.current
      }).catch(() => {});
    }
    if (mode === 'soal' && typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => soalRef.current?.restoreScroll());
    }
  };

  const handleToggleStudentDraw = () => {
    const next = !allowStudentDraw;
    setAllowStudentDraw(next);
    sendData({ type: 'wb-permission', allowStudentDraw: next });
    if (room?.id && isTeacher) {
      updateLiveRoom(room.id, { allowStudentDraw: next }).catch(() => {});
    }
  };

  const handleSoalPathChange = (nextPath, { persist = true } = {}) => {
    setSoalPath(nextPath);
    if (persist && room?.id) {
      updateLiveRoom(room.id, {
        sharedPath: nextPath,
        sharedPathBy: clientIdRef.current
      }).catch(() => {});
    }
  };

  const handleDeviceChange = async ({ videoDeviceId, audioDeviceId }) => {
    try {
      if (sessionRef.current) {
        const updated = await sessionRef.current.switchDevice({ videoDeviceId, audioDeviceId });
        setLocalStreamState(updated);
        setLocalMediaRev((v) => v + 1);
      } else {
        localStreamRef.current?.getTracks().forEach((t) => t.stop());
        const res = await acquireLocalMedia({
          video: true,
          audio: true,
          videoDeviceId: videoDeviceId || selectedCamId,
          audioDeviceId: audioDeviceId || selectedMicId
        });
        localStreamRef.current = res.stream;
        setLocalStreamState(res.stream);
        setLocalMediaRev((v) => v + 1);
        bindPrejoinPreview(res.stream);
      }
      if (videoDeviceId) setSelectedCamId(videoDeviceId);
      if (audioDeviceId) setSelectedMicId(audioDeviceId);
      attachStreams();
    } catch {
      setMediaWarning('Gagal mengganti perangkat kamera/mikrofon.');
    }
  };

  const handleCopyRoomLink = async () => {
    const url = buildRoomUrl(roomId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      window.prompt('Salin link kelas privat:', url);
    }
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    const msg = {
      type: 'chat',
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      senderEmail: auth.email,
      senderName: auth.displayName || (isTeacher ? 'Pengajar' : 'Murid'),
      text,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    seenChatIdsRef.current.add(msg.id);
    setChatMessages((prev) => [...prev.slice(-80), msg]);
    sendData(msg);
    queuePersistSyncOp(msg, { immediate: true });
    setChatInput('');
  };

  const handleLeaveTemporary = () => {
    sessionRef.current?.destroy();
    sessionRef.current = null;
    screenStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    navigate(isTeacher ? '/kelas' : '/');
  };

  const handleEndForAll = async () => {
    sessionRef.current?.destroy();
    sessionRef.current = null;
    screenStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    if (room?.id) {
      await endLiveRoom(room.id).catch(() => {});
    }
    navigate('/kelas');
  };

  if (auth.isLoading || roomLoading) {
    return (
      <div className="live-lobby-shell">
        <div className="route-fallback" role="status" style={{ minHeight: '50vh' }}>
          <Loader2 size={32} className="spinner route-fallback-icon" />
          <span>Menyiapkan ruang kelas privat...</span>
        </div>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return <RoomLoginCard auth={auth} />;
  }

  if (roomError || !room || !isAuthorized) {
    return (
      <div className="live-lobby-shell" style={{ maxWidth: 540 }}>
        <section className="info-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
          <ShieldAlert size={36} style={{ color: 'var(--status-brick)', marginBottom: '0.6rem' }} />
          <h1 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>Akses Ruang Kelas Ditolak</h1>
          <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
            {roomError ||
              `Email Anda (${auth.email}) tidak terdaftar pada undangan sesi kelas ini, atau ruang kelas sudah dihapus.`}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-royal" onClick={auth.logout}>
              <LogOut size={14} /> Ganti Akun Email
            </button>
            <Link to="/" className="btn btn-outline">
              Ke Portal Utama
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (room.status === 'ended') {
    return (
      <div className="live-lobby-shell" style={{ maxWidth: 540 }}>
        <section className="info-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
          <h1 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>Sesi Kelas Telah Berakhir</h1>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.1rem' }}>
            {room.topic ? `Topik: ${room.topic}. ` : ''}Terima kasih telah mengikuti sesi belajar bersama Duta e-dukasi.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {isTeacher ? (
              <Link to="/kelas" className="btn btn-royal">
                Kembali ke Daftar Kelas
              </Link>
            ) : (
              <Link to="/paket-soal" className="btn btn-royal">
                Lanjut Latihan Paket Soal
              </Link>
            )}
            <Link to="/" className="btn btn-outline">
              Beranda
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const roomUrl = buildRoomUrl(room.id);
  const waInviteUrl = buildWhatsappInviteUrl({
    roomUrl,
    studentName: room.studentName,
    studentEmail: room.studentEmail,
    topic: room.topic,
    phone: room.studentPhone
  });
  const counterpartLabel = isTeacher
    ? room.studentName || room.studentEmail
    : room.teacherName || 'Pengajar Duta e-dukasi';

  // Layar Persiapan (Pre-Join)
  if (!joined) {
    return (
      <div className="live-prejoin-shell">
        <div className="live-prejoin-card">
          <div>
            <div className="live-prejoin-preview">
              <video
                ref={prejoinVideoRef}
                autoPlay
                playsInline
                muted
                className="live-mirrored"
                style={{ visibility: camOn ? 'visible' : 'hidden' }}
              />
              {!camOn && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#1E293B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#CBD5E1',
                    fontSize: '0.88rem'
                  }}
                >
                  Kamera dimatikan
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`live-ctrl-btn ${micOn ? `is-mic-active ${localAudioLevel > 8 ? 'is-speaking' : ''}` : 'is-off'}`}
                onClick={toggleMic}
              >
                {micOn ? <Mic size={15} /> : <MicOff size={15} />}
                <span>{micOn ? 'Mic Nyala' : 'Mic Mati'}</span>
                {micOn && <VoiceBars level={localAudioLevel} />}
              </button>
              <button
                type="button"
                className={`live-ctrl-btn ${!camOn ? 'is-off' : ''}`}
                onClick={toggleCam}
              >
                {camOn ? <Video size={15} /> : <VideoOff size={15} />}
                <span>{camOn ? 'Kamera Nyala' : 'Kamera Mati'}</span>
              </button>
            </div>
            {devices.microphones.length > 1 && (
              <div style={{ marginTop: '0.55rem' }}>
                <select
                  aria-label="Pilih mikrofon"
                  value={selectedMicId}
                  onChange={(e) => handleDeviceChange({ audioDeviceId: e.target.value })}
                  style={{
                    width: '100%',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px',
                    padding: '0.35rem 0.55rem',
                    fontSize: '0.8rem',
                    background: '#FFFFFF'
                  }}
                >
                  {devices.microphones.map((d, i) => (
                    <option key={d.deviceId || i} value={d.deviceId}>
                      Mic: {d.label || `Mikrofon ${i + 1}`}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <span className="live-status-pill is-active">Ruang Kelas Privat 1-on-1</span>
              <h1 style={{ fontSize: '1.35rem', marginTop: '0.45rem', marginBottom: '0.2rem' }}>
                {room.topic || 'Sesi Bimbingan Online'}
              </h1>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {isTeacher ? `Murid: ${room.studentName || room.studentEmail}` : `Pengajar: ${counterpartLabel}`}
              </p>
            </div>

            {mediaWarning && (
              <div style={{ margin: 0, fontSize: '0.8rem', color: '#B45309', background: '#FFFBEB', padding: '0.5rem 0.65rem', borderRadius: '8px', border: '1px solid #FDE68A', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <span>{mediaWarning}</span>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={retryAcquireMedia}
                  style={{ alignSelf: 'flex-start', fontSize: '0.78rem', padding: '0.3rem 0.65rem' }}
                >
                  <RefreshCw size={13} /> Coba Aktifkan Kamera &amp; Mic
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn btn-royal"
              onClick={handleJoinCall}
              disabled={joining}
              style={{ width: '100%', justifyContent: 'center', padding: '0.7rem 1rem' }}
            >
              <Video size={16} />
              <span>{joining ? 'Menghubungkan...' : 'Gabung ke Kelas Sekarang'}</span>
            </button>

            {isTeacher && (
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-outline" onClick={handleCopyRoomLink} style={{ flex: 1, justifyContent: 'center', fontSize: '0.8rem' }}>
                  {copiedLink ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
                </button>
                <a
                  href={waInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ flex: 1, justifyContent: 'center', fontSize: '0.8rem', textDecoration: 'none' }}
                >
                  <MessageCircle size={14} />
                  <span>Kirim WA</span>
                </a>
              </div>
            )}

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Masuk sebagai <strong>{auth.email}</strong> ·{' '}
              <Link to={isTeacher ? '/kelas' : '/'}>Kembali</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeTransport =
    netStats.transportType && netStats.transportType !== '...'
      ? netStats.transportType
      : iceProvider === 'stun-only'
        ? 'P2P'
        : 'TURN';

  const connLabel =
    connState === 'connected'
      ? `Terhubung · ${activeTransport}`
      : connState === 'connecting'
        ? 'Menghubungkan...'
        : connState === 'failed' || connState === 'disconnected'
          ? 'Menyambung ulang...'
          : isTeacher
            ? 'Menunggu murid...'
            : 'Menyambung...';

  const connClass =
    connState === 'connected'
      ? 'is-connected'
      : connState === 'failed' || connState === 'disconnected'
        ? 'is-failed'
        : '';

  const unlockRemoteAudio = () => {
    const remStream = remoteStreamRef.current;
    if (remStream?.getAudioTracks?.().some((t) => t.readyState === 'live')) {
      rebindRemoteAudioElement();
      return;
    }
    const audioEl = remoteAudioRef.current;
    if (!audioEl) return;
    audioEl.muted = false;
    audioEl.volume = 1;
    const p = audioEl.play?.();
    if (p && typeof p.then === 'function') {
      p.then(() => setAudioPlayBlocked(false)).catch(() => setAudioPlayBlocked(true));
    } else {
      setAudioPlayBlocked(false);
    }
  };

  return (
    <div className="live-studio" onClick={audioPlayBlocked ? unlockRemoteAudio : undefined}>
      {/* Elemen audio persisten agar suara tetap lancar saat pindah tab Soal / Whiteboard / Video */}
      <audio ref={remoteAudioRef} autoPlay playsInline style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }} />
      {/* Top Bar */}
      <header className="live-topbar">
        <div className="live-topbar-brand">
          <div className="live-topbar-title">
            <strong>{room.topic || 'Duta Live · Kelas 1-on-1'}</strong>
            <span>{counterpartLabel}</span>
          </div>
          <span
            className={`live-conn-badge ${connClass}`}
            title={`Kuota sesi: ${formatDataBytes(netStats.totalBytes)} (${formatKbps(netStats.totalKbps)})${netStats.rttMs !== null ? ` · Ping: ${netStats.rttMs} ms` : ''} · Loss: ${netStats.packetLossPct}%`}
          >
            <span className="live-conn-dot" />
            {connLabel}
          </span>
          <span className={`live-timer-badge ${elapsedSec >= 5400 ? 'is-long' : ''}`} title="Durasi sesi berjalan">
            {formatCallDuration(elapsedSec)}
          </span>
          {audioPlayBlocked && (
            <button type="button" className="live-audio-unblock-btn" onClick={unlockRemoteAudio}>
              <Volume2 size={14} />
              <span>Aktifkan Suara</span>
            </button>
          )}
        </div>

        <div className="live-mode-tabs" role="tablist" aria-label="Mode area kerja">
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'soal'}
            className={`live-mode-tab ${workspaceMode === 'soal' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('soal')}
          >
            <BookOpen size={14} />
            <span>Soal &amp; Materi</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'whiteboard'}
            className={`live-mode-tab ${workspaceMode === 'whiteboard' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('whiteboard')}
          >
            <PenTool size={14} />
            <span>Whiteboard</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'video'}
            className={`live-mode-tab ${workspaceMode === 'video' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('video')}
          >
            <LayoutGrid size={14} />
            <span>Video &amp; Layar</span>
          </button>
        </div>

        <div className="live-topbar-right">
          {isTeacher && (
            <>
              <button type="button" className="live-top-btn" onClick={handleCopyRoomLink}>
                {copiedLink ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedLink ? 'Tersalin' : 'Link'}</span>
              </button>
              <a href={waInviteUrl} target="_blank" rel="noopener noreferrer" className="live-top-btn">
                <MessageCircle size={13} />
                <span>WA</span>
              </a>
              <button
                type="button"
                className="live-top-btn"
                onClick={() => ringLiveRoom(room.id)}
                title="Kirim dering panggilan ulang ke layar murid"
              >
                <PhoneCall size={13} />
                <span>Panggil</span>
              </button>
            </>
          )}
          <button
            type="button"
            className="live-top-btn"
            onClick={() => setDockCollapsed((c) => !c)}
            title={dockCollapsed ? 'Tampilkan panel kamera & chat' : 'Sembunyikan panel kamera agar papan lebih luas'}
          >
            {dockCollapsed ? <PanelRightOpen size={14} /> : <PanelRightClose size={14} />}
          </button>
        </div>
      </header>

      {(connState === 'failed' || connState === 'disconnected') && (
        <div className="live-reconnect-banner" role="status">
          <span>
            {iceProvider === 'stun-only'
              ? 'Koneksi audio/video terganggu (NAT/Wi-Fi). Whiteboard & Soal tetap tersinkron lewat Cloud — coba klik "Hubungkan Ulang" atau matikan kamera sementara.'
              : 'Koneksi audio/video sedang menyambung ulang otomatis. Whiteboard & Soal tetap tersinkron lewat Cloud.'}
          </span>
        </div>
      )}

      {/* Main Body */}
      <div className="live-body">
        <section className={`live-stage ${workspaceMode === 'video' ? 'is-video-mode' : ''}`}>
          {/* Panel Soal (tetap ter-mount agar jawaban & scroll tidak hilang saat pindah ke whiteboard) */}
          <div className={`live-stage-pane ${workspaceMode === 'soal' ? '' : 'is-hidden'}`}>
            <LiveSoalPanel
              ref={soalRef}
              currentPath={soalPath}
              onPathChange={handleSoalPathChange}
              onSendData={sendData}
              onPersistSyncOp={queuePersistSyncOp}
            />
          </div>

          {/* Panel Whiteboard */}
          <div className={`live-stage-pane ${workspaceMode === 'whiteboard' ? '' : 'is-hidden'}`}>
            <LiveWhiteboard
              ref={whiteboardRef}
              role={isTeacher ? 'teacher' : 'student'}
              allowStudentDraw={allowStudentDraw}
              onToggleStudentDraw={handleToggleStudentDraw}
              onSendData={sendData}
              onPersistSyncOp={queuePersistSyncOp}
              syncStatusLabel={dcOpen ? 'P2P + Cloud' : cloudSyncReady ? 'Cloud Aktif' : ''}
              isVisible={workspaceMode === 'whiteboard'}
            />
          </div>

          {/* Panel Video & Screen Share Besar */}
          {workspaceMode === 'video' && (
            <div className="live-video-stage">
              <video ref={stageRemoteVideoRef} autoPlay playsInline muted className="live-video-main" />
              {connState !== 'connected' && (
                <div className="live-video-placeholder" style={{ position: 'absolute' }}>
                  <Video size={36} />
                  <span>Menunggu video / screen share dari {counterpartLabel}...</span>
                </div>
              )}
              <div className="live-video-pip">
                <video
                  ref={stagePipVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className={screenSharing ? '' : 'live-mirrored'}
                  style={{ visibility: camOn || screenSharing ? 'visible' : 'hidden' }}
                />
                <span className="live-video-card-label">
                  {screenSharing ? 'Layar Anda' : 'Anda'}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Side Dock: Video 1-on-1 + Quick Chat */}
        <aside className={`live-dock ${dockCollapsed ? 'is-collapsed' : ''}`}>
          {workspaceMode !== 'video' && (
            <>
              <div
                className={`live-video-card ${remoteMedia.micOn && remoteAudioLevel > 8 ? 'is-speaking' : ''}`}
                onClick={() => handleModeSwitch('video')}
                style={{ cursor: 'pointer' }}
                title="Klik untuk perbesar video/layar"
              >
                <video ref={dockRemoteVideoRef} autoPlay playsInline muted />
                {!remoteMedia.camOn && !remoteMedia.screenSharing && (
                  <div style={{ position: 'absolute', inset: 0, background: '#1E293B' }} />
                )}
                <span className="live-video-card-label">
                  {remoteMedia.micOn && remoteMedia.hasAudioTrack !== false ? (
                    <Mic size={11} style={{ color: '#4ADE80' }} />
                  ) : (
                    <MicOff size={11} style={{ color: '#F87171' }} />
                  )}
                  <span>{counterpartLabel}</span>
                  {remoteMedia.micOn && <VoiceBars level={remoteAudioLevel} />}
                </span>
              </div>
              <div className={`live-video-card ${micOn && localAudioLevel > 8 ? 'is-speaking' : ''}`}>
                <video
                  ref={dockLocalVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className={screenSharing ? '' : 'live-mirrored'}
                  style={{ visibility: camOn || screenSharing ? 'visible' : 'hidden' }}
                />
                <span className="live-video-card-label">
                  {micOn ? (
                    <Mic size={11} style={{ color: '#4ADE80' }} />
                  ) : (
                    <MicOff size={11} style={{ color: '#F87171' }} />
                  )}
                  <span>{screenSharing ? 'Berbagi Layar' : 'Anda'}</span>
                  {micOn && <VoiceBars level={localAudioLevel} />}
                </span>
              </div>
            </>
          )}

          <div className="live-chat-box">
            <div className="live-chat-header">
              <span>Catatan &amp; Chat Sesi</span>
              <span style={{ fontSize: '0.68rem', color: dcOpen ? '#4ADE80' : cloudSyncReady ? '#60A5FA' : '#94A3B8' }}>
                {dcOpen ? 'P2P + Cloud' : cloudSyncReady ? 'Sinkron Cloud' : 'Menunggu'}
              </span>
            </div>
            <div className="live-chat-messages">
              {chatMessages.length === 0 ? (
                <span style={{ fontSize: '0.74rem', color: '#64748B' }}>
                  Kirim link soal, rumus, atau pesan singkat di sini.
                </span>
              ) : (
                chatMessages.map((m) => {
                  const mine = normalizeEmail(m.senderEmail) === normalizeEmail(auth.email);
                  return (
                    <div key={m.id} className={`live-chat-msg ${mine ? 'is-mine' : ''}`}>
                      <small>
                        {m.senderName} · {m.time}
                      </small>
                      {m.text}
                    </div>
                  );
                })
              )}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendChat} className="live-chat-form">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ketik pesan..."
              />
              <button type="submit" className="live-top-btn" aria-label="Kirim pesan">
                <Send size={13} />
              </button>
            </form>
          </div>
        </aside>
      </div>

      {/* Popover Pemilihan Kamera/Mic */}
      {showDevices && (
        <div className="live-device-popover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '0.88rem' }}>Pengaturan Perangkat</strong>
            <button type="button" className="live-top-btn" onClick={() => setShowDevices(false)}>
              Tutup
            </button>
          </div>
          <label>
            <span>Mikrofon</span>
            <select
              value={selectedMicId}
              onChange={(e) => handleDeviceChange({ audioDeviceId: e.target.value })}
            >
              {devices.microphones.map((d, i) => (
                <option key={d.deviceId || i} value={d.deviceId}>
                  {d.label || `Mikrofon ${i + 1}`}
                </option>
              ))}
            </select>
          </label>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.75rem', color: '#CBD5E1' }}>
            <span>Tes Suara Mic:</span>
            <span className="live-audio-meter" style={{ width: 120, height: 8 }}>
              <span className="live-audio-meter-fill" style={{ width: `${micOn ? Math.max(6, localAudioLevel) : 0}%` }} />
            </span>
          </div>
          <label>
            <span>Kamera</span>
            <select
              value={selectedCamId}
              onChange={(e) => handleDeviceChange({ videoDeviceId: e.target.value })}
            >
              {devices.cameras.map((d, i) => (
                <option key={d.deviceId || i} value={d.deviceId}>
                  {d.label || `Kamera ${i + 1}`}
                </option>
              ))}
            </select>
          </label>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.74rem', color: '#94A3B8' }}>
            <span>Kuota Sesi (Otomatis Hemat):</span>
            <strong style={{ color: '#E2E8F0' }}>
              {formatDataBytes(netStats.totalBytes)} · {formatKbps(netStats.totalKbps)}
            </strong>
          </div>
          <button
            type="button"
            className="live-top-btn"
            onClick={() => {
              retryAcquireMedia();
              enumerateMediaDevices().then(setDevices).catch(() => {});
            }}
            style={{ justifyContent: 'center' }}
          >
            <RefreshCw size={13} /> Deteksi Ulang Mic &amp; Kamera
          </button>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <footer className="live-controls-bar">
        <button
          type="button"
          className={`live-ctrl-btn ${micOn ? `is-mic-active ${localAudioLevel > 8 ? 'is-speaking' : ''}` : 'is-off'}`}
          onClick={toggleMic}
          title="Pintasan keyboard: M"
        >
          {micOn ? <Mic size={16} /> : <MicOff size={16} />}
          <span>{micOn ? 'Mic' : 'Mic Mati'}</span>
          {micOn && <VoiceBars level={localAudioLevel} />}
        </button>

        <button
          type="button"
          className={`live-ctrl-btn ${!camOn ? 'is-off' : ''}`}
          onClick={toggleCam}
          title="Pintasan keyboard: V"
        >
          {camOn ? <Video size={16} /> : <VideoOff size={16} />}
          <span>{camOn ? 'Kamera' : 'Kamera Mati'}</span>
        </button>

        <button
          type="button"
          className={`live-ctrl-btn ${screenSharing ? 'is-sharing' : ''}`}
          onClick={toggleScreenShare}
        >
          {screenSharing ? <MonitorOff size={16} /> : <MonitorUp size={16} />}
          <span>{screenSharing ? 'Stop Share' : 'Share Screen'}</span>
        </button>

        <button
          type="button"
          className="live-ctrl-btn"
          onClick={() => setShowDevices((s) => !s)}
          title="Pilih kamera & mikrofon"
        >
          <Settings size={16} />
          <span>Perangkat</span>
        </button>

        <button
          type="button"
          className="live-ctrl-btn"
          onClick={() => {
            rebindRemoteAudioElement();
            sessionRef.current?.requestFullReconnect({ forceFreshTurn: true }).catch(() => {});
          }}
          title="Segarkan koneksi audio/video bila jaringan sempat putus"
        >
          <RefreshCw size={15} />
          <span>Hubungkan Ulang</span>
        </button>

        {isTeacher ? (
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="live-ctrl-btn is-danger"
              onClick={() => setShowTeacherExitMenu((v) => !v)}
            >
              <PhoneOff size={16} />
              <span>Akhiri / Keluar</span>
            </button>
            {showTeacherExitMenu && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '3rem',
                  right: 0,
                  background: '#1E293B',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '10px',
                  padding: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  width: 220,
                  zIndex: 70
                }}
              >
                <button type="button" className="live-top-btn" onClick={handleLeaveTemporary}>
                  Keluar Sementara (Ruang Tetap Buka)
                </button>
                <button
                  type="button"
                  className="live-top-btn"
                  style={{ background: '#B91C1C', borderColor: '#DC2626', color: '#FFFFFF' }}
                  onClick={handleEndForAll}
                >
                  Akhiri Kelas untuk Semua
                </button>
              </div>
            )}
          </div>
        ) : (
          <button type="button" className="live-ctrl-btn is-danger" onClick={handleLeaveTemporary}>
            <PhoneOff size={16} />
            <span>Keluar Sesi</span>
          </button>
        )}
      </footer>
    </div>
  );
}
