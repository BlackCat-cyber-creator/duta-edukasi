import {
  addIceCandidate,
  subscribeIceCandidates,
  updateLiveRoom
} from '../firebase/liveRooms';
import {
  DEFAULT_ICE_SERVERS,
  DEFAULT_QUALITY_MODE,
  getQualityPreset
} from './liveConfig';

const DATA_CHUNK_MAX_CHARS = 12000;
const DC_HIGH_WATERMARK_BYTES = 65536;

export function optimizeSdpForLowBandwidth(sdp, { audioMaxBitrate = 24000 } = {}) {
  if (!sdp || typeof sdp !== 'string') return sdp;
  const eol = sdp.includes('\r\n') ? '\r\n' : '\n';
  const lines = sdp.split(/\r?\n/);

  let opusPt = null;
  let opusRtpmapIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^a=rtpmap:(\d+)\s+opus\/48000/i);
    if (m) {
      opusPt = m[1];
      opusRtpmapIdx = i;
      break;
    }
  }
  if (!opusPt) return sdp;

  const desiredParams = {
    minptime: '10',
    useinbandfec: '1',
    usedtx: '0',
    stereo: '0',
    'sprop-stereo': '0',
    maxaveragebitrate: String(Math.max(12000, Number(audioMaxBitrate) || 24000))
  };

  const fmtpPrefix = `a=fmtp:${opusPt} `;
  const fmtpIdx = lines.findIndex((l) => l.startsWith(fmtpPrefix));
  if (fmtpIdx !== -1) {
    const rawParams = lines[fmtpIdx].slice(fmtpPrefix.length).trim();
    const map = new Map();
    if (rawParams) {
      rawParams.split(';').forEach((part) => {
        const trimmed = part.trim();
        if (!trimmed) return;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) {
          map.set(trimmed, '');
        } else {
          map.set(trimmed.slice(0, eqIdx).trim(), trimmed.slice(eqIdx + 1).trim());
        }
      });
    }
    for (const [k, v] of Object.entries(desiredParams)) {
      map.set(k, v);
    }
    const merged = Array.from(map.entries())
      .map(([k, v]) => (v === '' ? k : `${k}=${v}`))
      .join(';');
    lines[fmtpIdx] = `${fmtpPrefix}${merged}`;
  } else if (opusRtpmapIdx !== -1) {
    const merged = Object.entries(desiredParams)
      .map(([k, v]) => `${k}=${v}`)
      .join(';');
    lines.splice(opusRtpmapIdx + 1, 0, `${fmtpPrefix}${merged}`);
  }

  return lines.join(eol);
}

export async function fetchIceConfiguration(getIdToken, roomId = '') {
  try {
    const token = typeof getIdToken === 'function' ? await getIdToken() : null;
    if (!token) {
      return { iceServers: DEFAULT_ICE_SERVERS, provider: 'stun-only', hasTurn: false, limitReached: false };
    }
    const res = await fetch('/api/turn-credentials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(roomId ? { roomId } : {})
    });
    if (!res.ok) {
      return { iceServers: DEFAULT_ICE_SERVERS, provider: 'stun-only', hasTurn: false, limitReached: false };
    }
    const data = await res.json();
    if (Array.isArray(data?.iceServers) && data.iceServers.length > 0) {
      const provider = data.provider || 'stun-only';
      return {
        iceServers: data.iceServers,
        provider,
        hasTurn: Boolean(data.hasTurn ?? provider !== 'stun-only'),
        limitReached: Boolean(data.limitReached)
      };
    }
  } catch {
    // Fallback ke STUN bawaan bila endpoint tidak terjangkau (mis. vite dev tanpa serverless)
  }
  return { iceServers: DEFAULT_ICE_SERVERS, provider: 'stun-only', hasTurn: false, limitReached: false };
}

export async function enumerateMediaDevices() {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) {
    return { cameras: [], microphones: [] };
  }
  try {
    const list = await navigator.mediaDevices.enumerateDevices();
    return {
      cameras: list.filter((d) => d.kind === 'videoinput'),
      microphones: list.filter((d) => d.kind === 'audioinput')
    };
  } catch {
    return { cameras: [], microphones: [] };
  }
}

export function formatMediaError(err) {
  const name = String(err?.name || '');
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'Izin kamera/mikrofon ditolak browser. Klik ikon gembok di samping alamat situs, pilih "Izinkan" untuk Kamera & Mikrofon, lalu muat ulang halaman.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'Kamera atau mikrofon tidak ditemukan di perangkat ini. Pastikan webcam/mic terpasang.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Kamera/mikrofon sedang dipakai aplikasi lain (Zoom, Meet, OBS, dll). Tutup aplikasi tersebut lalu coba lagi.';
  }
  if (name === 'OverconstrainedError') {
    return 'Perangkat kamera/mikrofon yang dipilih tidak tersedia. Pilih perangkat lain.';
  }
  return 'Kamera dan mikrofon belum aktif. Klik "Coba Aktifkan Kamera & Mic" atau izinkan lewat ikon gembok browser.';
}

export async function requestSingleTrack(kind, deviceId = '', qualityMode = DEFAULT_QUALITY_MODE) {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return { track: null, error: 'Browser tidak mendukung akses kamera dan mikrofon.' };
  }
  const preset = getQualityPreset(qualityMode);
  const cap = preset.capture || { width: 640, height: 360, frameRate: 15 };
  const constraints =
    kind === 'video'
      ? {
          video: {
            width: { ideal: cap.width },
            height: { ideal: cap.height },
            frameRate: { ideal: cap.frameRate, max: Math.max(24, cap.frameRate) },
            ...(deviceId ? { deviceId: { ideal: deviceId } } : {})
          },
          audio: false
        }
      : {
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            ...(deviceId ? { deviceId: { ideal: deviceId } } : {})
          },
          video: false
        };
  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    const track = kind === 'video' ? stream.getVideoTracks()[0] : stream.getAudioTracks()[0];
    return { track: track || null, error: track ? '' : formatMediaError(null) };
  } catch (err) {
    if (kind === 'audio') {
      try {
        const fallback = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        const track = fallback.getAudioTracks()[0];
        if (track) return { track, error: '' };
      } catch {
        // lanjutkan error asli
      }
    }
    return { track: null, error: formatMediaError(err) };
  }
}

export async function acquireLocalMedia({
  video = true,
  audio = true,
  videoDeviceId = '',
  audioDeviceId = '',
  qualityMode = DEFAULT_QUALITY_MODE
} = {}) {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return {
      stream: typeof MediaStream !== 'undefined' ? new MediaStream() : null,
      hasAudio: false,
      hasVideo: false,
      warning: 'Browser tidak mendukung akses kamera dan mikrofon.'
    };
  }

  const preset = getQualityPreset(qualityMode);
  const wantVideo = Boolean(video && preset.videoEnabled);

  const buildAudioConstraint = (simple = false) => {
    if (!audio) return false;
    if (simple) {
      return audioDeviceId ? { deviceId: { ideal: audioDeviceId } } : true;
    }
    return {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
      ...(audioDeviceId ? { deviceId: { exact: audioDeviceId } } : {})
    };
  };

  const cap = preset.capture || { width: 640, height: 360, frameRate: 15 };
  const audioConstraint = buildAudioConstraint(false);
  const videoConstraint = wantVideo
    ? {
        width: { ideal: cap.width },
        height: { ideal: cap.height },
        frameRate: { ideal: cap.frameRate, max: Math.max(24, cap.frameRate) },
        ...(videoDeviceId ? { deviceId: { exact: videoDeviceId } } : {})
      }
    : false;

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: audioConstraint,
      video: videoConstraint
    });
    return {
      stream,
      hasAudio: stream.getAudioTracks().length > 0,
      hasVideo: stream.getVideoTracks().length > 0,
      warning: '',
      errorName: ''
    };
  } catch (err) {
    const errorName = String(err?.name || '');
    const isPermission = errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError';
    if (!isPermission && audio && wantVideo) {
      try {
        const relaxed = await navigator.mediaDevices.getUserMedia({
          audio: buildAudioConstraint(true),
          video: videoConstraint
        });
        return {
          stream: relaxed,
          hasAudio: relaxed.getAudioTracks().length > 0,
          hasVideo: relaxed.getVideoTracks().length > 0,
          warning: '',
          errorName: ''
        };
      } catch {
        // lanjut fallback satu per satu
      }
      try {
        const audioOnly = await navigator.mediaDevices.getUserMedia({
          audio: buildAudioConstraint(true),
          video: false
        });
        return {
          stream: audioOnly,
          hasAudio: audioOnly.getAudioTracks().length > 0,
          hasVideo: false,
          warning: `${formatMediaError(err)} (Mikrofon tetap aktif.)`,
          errorName
        };
      } catch {
        // lanjut fallback video-only jika mic gagal
      }
      try {
        const videoOnly = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: videoConstraint
        });
        return {
          stream: videoOnly,
          hasAudio: false,
          hasVideo: videoOnly.getVideoTracks().length > 0,
          warning: 'Mikrofon tidak terdeteksi atau sedang dipakai aplikasi lain (Kamera tetap aktif). Cek izin atau pilih mikrofon lain di menu Perangkat.',
          errorName
        };
      } catch {
        // lanjut fallback kosong
      }
    }
    return {
      stream: new MediaStream(),
      hasAudio: false,
      hasVideo: false,
      warning: formatMediaError(err),
      errorName
    };
  }
}

export class LiveRtcSession {
  constructor({
    roomId,
    role,
    iceServers,
    localStream,
    studentUid = null,
    initialStudentJoinedAt = null,
    initialStudentReconnectAt = null,
    qualityMode = DEFAULT_QUALITY_MODE,
    onRemoteStream,
    onConnectionState,
    onDataMessage,
    onDataChannelState,
    onReconnected,
    onIceRefreshNeeded,
    onLocalTrackEnded,
    onError
  }) {
    this.roomId = roomId;
    this.role = role;
    this.iceServers = iceServers?.length ? iceServers : DEFAULT_ICE_SERVERS;
    this.localStream = localStream || new MediaStream();
    this.studentUid = studentUid;
    this.qualityMode = qualityMode || DEFAULT_QUALITY_MODE;
    this.remoteVideoDemand = 'thumb';

    this.onRemoteStream = onRemoteStream || (() => {});
    this.onConnectionState = onConnectionState || (() => {});
    this.onDataMessage = onDataMessage || (() => {});
    this.onDataChannelState = onDataChannelState || (() => {});
    this.onReconnected = onReconnected || (() => {});
    this.onIceRefreshNeeded = typeof onIceRefreshNeeded === 'function' ? onIceRefreshNeeded : null;
    this.onLocalTrackEnded = typeof onLocalTrackEnded === 'function' ? onLocalTrackEnded : null;
    this.onError = onError || (() => {});

    this.pc = null;
    this.dc = null;
    this.audioSender = null;
    this.videoSender = null;
    this.cameraTrack = this.localStream.getVideoTracks()[0] || null;
    this.audioTrack = this.localStream.getAudioTracks()[0] || null;
    this.bindAudioTrackMonitor(this.audioTrack);
    if (this.cameraTrack && 'contentHint' in this.cameraTrack) {
      this.cameraTrack.contentHint = 'motion';
    }
    this.iceFetchedAt = Date.now();
    this.screenStream = null;
    this.remoteStream = new MediaStream();
    this.remoteStreamRev = 0;
    this.lastRemoteEnergy = 0;
    this.lastRemoteEnergyAt = 0;

    this.destroyed = false;
    this.currentEpoch = 1;
    this.lastHandledOfferEpoch = 0;
    this.lastHandledAnswerEpoch = 0;
    this.lastStudentJoinedAt = initialStudentJoinedAt;
    this.lastStudentReconnectAt = initialStudentReconnectAt;
    this.pendingRemoteCandidates = [];
    this.candidatesByEpoch = new Map();
    this.seenCandidateIds = new Set();
    this.incomingChunks = new Map();

    this.disconnectTimer = null;
    this.reconnectTimer = null;
    this.networkTimer = null;
    this.encodingSettleTimer = null;
    this.consecutiveFailures = 0;
    this.lastFailureAt = 0;
    this.forceRelay = false;
    this.wasConnectedOnce = false;
    this.unsubCandidates = () => {};

    this.cumulativeBytesOffset = 0;
    this.lastPcBytes = 0;
    this.prevRateSample = null;
    this.lastRateMetrics = { txKbps: 0, rxKbps: 0, packetLossPct: 0 };
    this.chunkChain = Promise.resolve();
    this.snapshotChain = Promise.resolve();
    this.pcFreshForNextOffer = true;

    this.handleNetworkShift = () => {
      if (this.destroyed || this.networkTimer) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      const st = this.pc?.connectionState;
      const ist = this.pc?.iceConnectionState;
      if (st === 'connected' || ist === 'connected' || ist === 'completed') {
        return;
      }
      this.networkTimer = setTimeout(() => {
        this.networkTimer = null;
        if (this.destroyed || !this.pc) return;
        const curSt = this.pc.connectionState;
        const curIst = this.pc.iceConnectionState;
        if (curSt === 'connected' || curIst === 'connected' || curIst === 'completed') return;
        this.restartIce({ forceFreshTurn: false }).catch(() => {});
      }, 1500);
    };

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('online', this.handleNetworkShift);
    }
    if (typeof navigator !== 'undefined' && navigator.connection?.addEventListener) {
      navigator.connection.addEventListener('change', this.handleNetworkShift);
    }

    this.initPeerConnection();
  }

  bindAudioTrackMonitor(track) {
    if (!track || track.kind !== 'audio') return;
    track.onended = () => {
      if (this.destroyed) return;
      if (this.audioTrack === track) {
        this.onLocalTrackEnded?.('audio');
      }
    };
  }

  async refreshIceServersIfNeeded(force = false) {
    if (this.destroyed || !this.onIceRefreshNeeded) return;
    const iceAgeMs = Date.now() - (this.iceFetchedAt || 0);
    if (!force && iceAgeMs < 45 * 60 * 1000) return;
    try {
      const fresh = await this.onIceRefreshNeeded();
      if (Array.isArray(fresh) && fresh.length > 0) {
        this.iceServers = fresh;
        this.iceFetchedAt = Date.now();
        if (this.pc?.setConfiguration) {
          this.pc.setConfiguration({
            iceServers: this.iceServers,
            ...(this.forceRelay ? { iceTransportPolicy: 'relay' } : {})
          });
        }
      }
    } catch {
      // Abaikan jika refresh ICE gagal
    }
  }

  hasTurnServers() {
    return (this.iceServers || []).some((entry) => {
      const urls = Array.isArray(entry?.urls) ? entry.urls : [entry?.urls];
      return urls.some((u) => typeof u === 'string' && /^turns?:/i.test(u));
    });
  }

  applyCodecPreferences(videoTransceiver) {
    if (
      !videoTransceiver ||
      typeof videoTransceiver.setCodecPreferences !== 'function' ||
      typeof RTCRtpSender === 'undefined' ||
      typeof RTCRtpSender.getCapabilities !== 'function'
    ) {
      return;
    }
    try {
      const caps = RTCRtpSender.getCapabilities('video');
      const codecs = caps?.codecs;
      if (!Array.isArray(codecs) || codecs.length === 0) return;

      const scoreCodec = (c) => {
        const mime = String(c?.mimeType || '').toLowerCase();
        if (mime === 'video/vp9') return 0;
        if (mime === 'video/h264') return 1;
        if (mime === 'video/vp8') return 2;
        return 3;
      };
      const sorted = [...codecs].sort((a, b) => scoreCodec(a) - scoreCodec(b));
      videoTransceiver.setCodecPreferences(sorted);
    } catch {
      // Abaikan jika browser tidak mendukung setCodecPreferences
    }
  }

  initPeerConnection({ iceTransportPolicy = 'all' } = {}) {
    this.unsubCandidates();
    this.seenCandidateIds.clear();
    this.pcFreshForNextOffer = true;

    const rtcConfig = {
      iceServers: this.iceServers,
      iceCandidatePoolSize: 8
    };
    if (iceTransportPolicy === 'relay') {
      rtcConfig.iceTransportPolicy = 'relay';
    }

    this.pc = new RTCPeerConnection(rtcConfig);

    if (this.role === 'teacher') {
      const hasLiveAudio = Boolean(this.audioTrack && this.audioTrack.readyState === 'live');
      const audioTransceiver = hasLiveAudio
        ? this.pc.addTransceiver(this.audioTrack, { direction: 'sendrecv', streams: [this.localStream] })
        : this.pc.addTransceiver('audio', { direction: 'sendrecv' });
      const videoTransceiver = this.pc.addTransceiver('video', { direction: 'sendrecv' });
      this.applyCodecPreferences(videoTransceiver);
      this.audioSender = audioTransceiver.sender;
      this.videoSender = videoTransceiver.sender;

      if (this.audioTrack) {
        this.audioSender.setStreams?.(this.localStream);
        this.audioSender.replaceTrack(this.audioTrack).catch(() => {});
      }
      const activeVideo = this.screenStream?.getVideoTracks()[0] || this.cameraTrack;
      if (activeVideo) {
        this.videoSender.setStreams?.(this.localStream);
        this.videoSender.replaceTrack(activeVideo).catch(() => {});
      }
      this.applySenderEncodingParams().catch(() => {});
    }

    const emitRemoteStream = () => {
      this.remoteStreamRev += 1;
      this.onRemoteStream(this.remoteStream, this.remoteStreamRev);
    };

    this.pc.ontrack = (event) => {
      const track = event.track;
      if (!track) return;
      const nextTracks = this.remoteStream
        .getTracks()
        .filter((t) => t.kind !== track.kind && t.id !== track.id && t.readyState !== 'ended');
      nextTracks.push(track);
      this.remoteStream = new MediaStream(nextTracks);
      track.onunmute = emitRemoteStream;
      emitRemoteStream();
    };

    const candidateCol = this.role === 'teacher' ? 'offerCandidates' : 'answerCandidates';
    const remoteCandidateCol = this.role === 'teacher' ? 'answerCandidates' : 'offerCandidates';

    this.pc.onicecandidate = (event) => {
      if (!event.candidate || this.destroyed) return;
      addIceCandidate(this.roomId, candidateCol, event.candidate.toJSON(), this.currentEpoch).catch(
        () => {}
      );
    };

    this.unsubCandidates = subscribeIceCandidates(this.roomId, remoteCandidateCol, (cand) => {
      if (this.destroyed || !cand?.candidate) return;
      if (this.seenCandidateIds.has(cand.id)) return;
      this.seenCandidateIds.add(cand.id);

      const candEpoch = Number(cand.epoch || 1);
      if (candEpoch < this.currentEpoch) return;

      const rtcCand = new RTCIceCandidate({
        candidate: cand.candidate,
        sdpMid: cand.sdpMid,
        sdpMLineIndex: cand.sdpMLineIndex
      });

      if (candEpoch > this.currentEpoch) {
        const list = this.candidatesByEpoch.get(candEpoch) || [];
        list.push(rtcCand);
        this.candidatesByEpoch.set(candEpoch, list);
        return;
      }

      if (this.pc?.remoteDescription) {
        this.pc.addIceCandidate(rtcCand).catch(() => {});
      } else {
        this.pendingRemoteCandidates.push(rtcCand);
      }
    });

    const handleConnected = () => {
      const wasReconnect = this.wasConnectedOnce;
      this.wasConnectedOnce = true;
      this.consecutiveFailures = 0;
      if (this.disconnectTimer) {
        clearTimeout(this.disconnectTimer);
        this.disconnectTimer = null;
      }
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }
      this.onConnectionState('connected');
      this.applySenderEncodingParams().catch(() => {});
      if (this.encodingSettleTimer) clearTimeout(this.encodingSettleTimer);
      this.encodingSettleTimer = setTimeout(() => {
        this.encodingSettleTimer = null;
        if (!this.destroyed && this.pc) {
          this.applySenderEncodingParams().catch(() => {});
        }
      }, 1500);
      if (wasReconnect) {
        this.onReconnected();
      }
    };

    const scheduleFailureRecovery = () => {
      if (this.destroyed || this.reconnectTimer) return;
      const now = Date.now();
      if (now - this.lastFailureAt < 3000) return;
      this.lastFailureAt = now;
      this.consecutiveFailures += 1;

      if (!this.wasConnectedOnce && this.consecutiveFailures >= 3 && this.hasTurnServers() && !this.forceRelay) {
        this.forceRelay = true;
        this.rebuildPeerConnection({ iceTransportPolicy: 'relay' })
          .then(() => this.restartIce({ forceFreshTurn: false }))
          .catch(() => {});
        return;
      }

      const delay = Math.min(15000, Math.round(1500 * Math.pow(1.6, Math.min(this.consecutiveFailures - 1, 5))));
      this.reconnectTimer = setTimeout(() => {
        this.reconnectTimer = null;
        if (this.destroyed) return;
        const st = this.pc?.connectionState;
        if (st !== 'connected') {
          this.restartIce({ forceFreshTurn: this.consecutiveFailures >= 3 }).catch(() => {});
        }
      }, delay);
    };

    this.pc.onconnectionstatechange = () => {
      const state = this.pc?.connectionState || 'new';
      this.onConnectionState(state);
      if (state === 'connected') {
        handleConnected();
      } else if (state === 'disconnected') {
        if (!this.disconnectTimer) {
          this.disconnectTimer = setTimeout(() => {
            this.disconnectTimer = null;
            if (!this.destroyed && this.pc?.connectionState !== 'connected') {
              this.restartIce({ forceFreshTurn: false }).catch(() => {});
            }
          }, 6500);
        }
      } else if (state === 'failed') {
        scheduleFailureRecovery();
      }
    };

    this.pc.oniceconnectionstatechange = () => {
      const iceState = this.pc?.iceConnectionState;
      if (iceState === 'connected' || iceState === 'completed') {
        handleConnected();
      } else if (iceState === 'failed') {
        scheduleFailureRecovery();
      }
    };

    if (this.role === 'teacher') {
      const dc = this.pc.createDataChannel('classroom', { ordered: true });
      this.bindDataChannel(dc);
    } else {
      this.pc.ondatachannel = (event) => {
        if (event.channel) this.bindDataChannel(event.channel);
      };
    }
  }

  async rebuildPeerConnection({ iceTransportPolicy = 'all' } = {}) {
    if (this.destroyed) return;
    if (this.disconnectTimer) {
      clearTimeout(this.disconnectTimer);
      this.disconnectTimer = null;
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.encodingSettleTimer) {
      clearTimeout(this.encodingSettleTimer);
      this.encodingSettleTimer = null;
    }
    this.cumulativeBytesOffset += this.lastPcBytes;
    this.lastPcBytes = 0;
    this.prevRateSample = null;
    this.lastRateMetrics = { txKbps: 0, rxKbps: 0, packetLossPct: 0 };
    if (this.dc) {
      try {
        this.dc.close();
      } catch {
        // ignore
      }
      this.dc = null;
    }
    if (this.pc) {
      try {
        this.pc.close();
      } catch {
        // ignore
      }
      this.pc = null;
    }
    this.pendingRemoteCandidates = [];
    this.remoteStream = new MediaStream();
    this.initPeerConnection({ iceTransportPolicy });
  }

  adoptBufferedCandidatesForEpoch(epoch) {
    const buffered = this.candidatesByEpoch.get(epoch);
    if (buffered && buffered.length > 0) {
      this.pendingRemoteCandidates.push(...buffered);
    }
    for (const key of Array.from(this.candidatesByEpoch.keys())) {
      if (key <= epoch) {
        this.candidatesByEpoch.delete(key);
      }
    }
  }

  bindDataChannel(dc) {
    this.dc = dc;
    dc.onopen = () => {
      this.onDataChannelState('open');
    };
    dc.onclose = () => {
      this.onDataChannelState('closed');
    };
    dc.onerror = () => {
      this.onDataChannelState('error');
    };
    dc.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg?.__dutaChunk) {
          const { id, idx, total, data } = msg.__dutaChunk;
          const entry = this.incomingChunks.get(id) || { parts: new Array(total), received: 0 };
          if (entry.parts[idx] === undefined) {
            entry.parts[idx] = data;
            entry.received += 1;
          }
          this.incomingChunks.set(id, entry);
          if (entry.received === total) {
            this.incomingChunks.delete(id);
            const full = JSON.parse(entry.parts.join(''));
            this.onDataMessage(full);
          }
          return;
        }
        this.onDataMessage(msg);
      } catch {
        // Abaikan pesan yang tidak valid
      }
    };
  }

  async flushPendingCandidates() {
    const queue = this.pendingRemoteCandidates;
    this.pendingRemoteCandidates = [];
    for (const c of queue) {
      try {
        await this.pc.addIceCandidate(c);
      } catch {
        // Abaikan kandidat kadaluarsa
      }
    }
  }

  async applySenderEncodingParams() {
    if (this.destroyed || !this.pc) return;
    const preset = getQualityPreset(this.qualityMode);

    if (this.audioSender?.getParameters && this.audioSender?.setParameters) {
      try {
        const aParams = this.audioSender.getParameters();
        if (!Array.isArray(aParams.encodings) || aParams.encodings.length === 0) {
          aParams.encodings = [{}];
        }
        aParams.encodings[0].maxBitrate = preset.audioBitrate;
        await this.audioSender.setParameters(aParams);
      } catch {
        // Abaikan bila browser menolak parameter audio
      }
    }

    if (this.videoSender?.getParameters && this.videoSender?.setParameters) {
      let desiredPref = null;
      try {
        const vParams = this.videoSender.getParameters();
        if (!Array.isArray(vParams.encodings) || vParams.encodings.length === 0) {
          vParams.encodings = [{}];
        }
        const isScreen = Boolean(this.screenStream);
        if (isScreen) {
          vParams.encodings[0].active = true;
          vParams.encodings[0].maxBitrate = preset.screen.maxBitrate;
          vParams.encodings[0].maxFramerate = preset.screen.maxFramerate;
          vParams.encodings[0].scaleResolutionDownBy = 1;
          desiredPref = 'maintain-resolution';
        } else if (
          !this.cameraTrack ||
          !this.cameraTrack.enabled ||
          !preset.videoEnabled ||
          this.remoteVideoDemand === 'none'
        ) {
          vParams.encodings[0].active = false;
        } else {
          const tier = (this.remoteVideoDemand === 'stage' ? preset.stage : preset.thumb) || {
            maxBitrate: 95000,
            maxFramerate: 10,
            scaleResolutionDownBy: 1.5
          };
          vParams.encodings[0].active = true;
          vParams.encodings[0].maxBitrate = tier.maxBitrate;
          vParams.encodings[0].maxFramerate = tier.maxFramerate;
          vParams.encodings[0].scaleResolutionDownBy = tier.scaleResolutionDownBy;
          desiredPref = 'maintain-framerate';
        }
        await this.videoSender.setParameters(vParams);

        if (desiredPref) {
          try {
            const prefParams = this.videoSender.getParameters();
            if (prefParams && prefParams.degradationPreference !== desiredPref) {
              prefParams.degradationPreference = desiredPref;
              await this.videoSender.setParameters(prefParams);
            }
          } catch {
            // Abaikan jika browser menolak perubahan degradationPreference
          }
        }
      } catch {
        // Abaikan bila browser belum siap menerima setParameters
      }
    }
  }

  async setQualityMode(mode) {
    this.qualityMode = mode || DEFAULT_QUALITY_MODE;
    const preset = getQualityPreset(this.qualityMode);
    if (this.cameraTrack?.applyConstraints && preset.capture) {
      await this.cameraTrack
        .applyConstraints({
          width: { ideal: preset.capture.width },
          height: { ideal: preset.capture.height },
          frameRate: { ideal: preset.capture.frameRate, max: Math.max(24, preset.capture.frameRate) }
        })
        .catch(() => {});
    }
    await this.applySenderEncodingParams();
  }

  async setRemoteVideoDemand(level) {
    const clean = ['none', 'thumb', 'stage'].includes(level) ? level : 'thumb';
    if (this.remoteVideoDemand === clean) return;
    this.remoteVideoDemand = clean;
    await this.applySenderEncodingParams();
  }

  async setLocalDescriptionOptimized(desc) {
    const preset = getQualityPreset(this.qualityMode);
    const optimizedSdp = optimizeSdpForLowBandwidth(desc?.sdp, {
      audioMaxBitrate: preset.audioBitrate
    });
    if (optimizedSdp && optimizedSdp !== desc?.sdp) {
      try {
        await this.pc.setLocalDescription({ type: desc.type, sdp: optimizedSdp });
        return { type: desc.type, sdp: optimizedSdp };
      } catch {
        // Fallback ke SDP asli jika browser menolak modifikasi
      }
    }
    await this.pc.setLocalDescription(desc);
    return { type: desc.type, sdp: desc.sdp };
  }

  async startTeacherCall({ epoch = 1, iceRestart = false } = {}) {
    if (this.destroyed || this.role !== 'teacher' || !this.pc) return;
    this.currentEpoch = epoch;
    this.lastHandledAnswerEpoch = 0;
    this.pendingRemoteCandidates = [];
    this.adoptBufferedCandidatesForEpoch(epoch);

    if (this.audioSender && this.audioTrack) {
      this.audioSender.setStreams?.(this.localStream);
      await this.audioSender.replaceTrack(this.audioTrack).catch(() => {});
    }
    const activeVideo = this.screenStream?.getVideoTracks()[0] || this.cameraTrack;
    if (this.videoSender && activeVideo) {
      this.videoSender.setStreams?.(this.localStream);
      await this.videoSender.replaceTrack(activeVideo).catch(() => {});
    }

    const offer = await this.pc.createOffer({ iceRestart });
    const appliedOffer = await this.setLocalDescriptionOptimized(offer);
    await this.applySenderEncodingParams();

    await updateLiveRoom(this.roomId, {
      callEpoch: epoch,
      offer: {
        type: appliedOffer.type,
        sdp: appliedOffer.sdp,
        epoch,
        iceRestart: Boolean(iceRestart)
      },
      answer: null
    });
  }

  async requestFullReconnect({ forceFreshTurn = false } = {}) {
    if (this.destroyed || !this.pc) return;
    if (forceFreshTurn) {
      this.consecutiveFailures = 0;
    }
    this.forceRelay = false;
    await this.refreshIceServersIfNeeded(forceFreshTurn);
    await this.rebuildPeerConnection({ iceTransportPolicy: 'all' });
    if (this.role === 'teacher') {
      const nextEpoch = this.currentEpoch + 1;
      await this.startTeacherCall({ epoch: nextEpoch, iceRestart: false });
    } else {
      await this.announceStudentJoined();
    }
  }

  async restartIce({ forceFreshTurn = false } = {}) {
    if (this.destroyed || !this.pc) return;
    if (forceFreshTurn) {
      this.consecutiveFailures = 0;
      if (this.forceRelay) {
        this.forceRelay = false;
        await this.rebuildPeerConnection({ iceTransportPolicy: 'all' });
      }
    }
    await this.refreshIceServersIfNeeded(forceFreshTurn);

    if (this.role === 'teacher') {
      const nextEpoch = this.currentEpoch + 1;
      await this.startTeacherCall({ epoch: nextEpoch, iceRestart: true });
    } else {
      await updateLiveRoom(this.roomId, {
        studentReconnectAt: new Date().toISOString()
      });
    }
  }

  async announceStudentJoined() {
    if (this.destroyed || this.role !== 'student') return;
    await updateLiveRoom(this.roomId, {
      status: 'active',
      studentUid: this.studentUid || null,
      studentJoinedAt: new Date().toISOString()
    });
  }

  handleRoomSnapshot(room) {
    if (!room || this.destroyed) return Promise.resolve();
    this.snapshotChain = this.snapshotChain
      .then(() => this._processRoomSnapshot(room))
      .catch(() => {});
    return this.snapshotChain;
  }

  async _processRoomSnapshot(room) {
    if (!room || this.destroyed || !this.pc) return;

    if (this.role === 'teacher') {
      const joinedChanged = room.studentJoinedAt && room.studentJoinedAt !== this.lastStudentJoinedAt;
      const reconnectChanged =
        room.studentReconnectAt && room.studentReconnectAt !== this.lastStudentReconnectAt;

      if (joinedChanged) {
        const isInitial = this.lastStudentJoinedAt === null;
        this.lastStudentJoinedAt = room.studentJoinedAt;
        if (!isInitial || !room.offer) {
          await this.refreshIceServersIfNeeded(false);
          const nextEpoch = Math.max(this.currentEpoch + 1, Number(room.callEpoch || 1) + 1);
          if (!isInitial && (this.wasConnectedOnce || !this.dc || this.dc.readyState !== 'open')) {
            this.forceRelay = false;
            this.consecutiveFailures = 0;
            await this.rebuildPeerConnection({ iceTransportPolicy: 'all' });
          }
          await this.startTeacherCall({ epoch: nextEpoch, iceRestart: false }).catch((err) =>
            this.onError(err?.message || 'Gagal memulai ulang koneksi.')
          );
          return;
        }
      }

      if (reconnectChanged) {
        const isInitialReconnect = this.lastStudentReconnectAt === null && !this.wasConnectedOnce;
        this.lastStudentReconnectAt = room.studentReconnectAt;
        if (!isInitialReconnect) {
          await this.refreshIceServersIfNeeded(false);
          const nextEpoch = Math.max(this.currentEpoch + 1, Number(room.callEpoch || 1) + 1);
          await this.startTeacherCall({ epoch: nextEpoch, iceRestart: true }).catch((err) =>
            this.onError(err?.message || 'Gagal menyambung ulang koneksi.')
          );
          return;
        }
      }

      const ans = room.answer;
      if (
        ans?.sdp &&
        Number(ans.epoch || 1) === this.currentEpoch &&
        this.lastHandledAnswerEpoch !== this.currentEpoch &&
        this.pc.signalingState === 'have-local-offer'
      ) {
        this.lastHandledAnswerEpoch = this.currentEpoch;
        await this.pc.setRemoteDescription(new RTCSessionDescription({ type: ans.type, sdp: ans.sdp }));
        this.adoptBufferedCandidatesForEpoch(this.currentEpoch);
        await this.flushPendingCandidates();
        await this.applySenderEncodingParams();
      }
      return;
    }

    // Student role
    const offer = room.offer;
    const offerEpoch = Number(offer?.epoch || 1);
    if (offer?.sdp && offerEpoch > this.lastHandledOfferEpoch) {
      const shouldRebuildForFreshOffer =
        this.lastHandledOfferEpoch > 0 && offer.iceRestart !== true && !this.pcFreshForNextOffer;
      this.lastHandledOfferEpoch = offerEpoch;
      this.currentEpoch = offerEpoch;
      this.pendingRemoteCandidates = [];
      if (shouldRebuildForFreshOffer) {
        this.forceRelay = false;
        this.consecutiveFailures = 0;
        await this.rebuildPeerConnection({ iceTransportPolicy: 'all' });
      }
      this.pcFreshForNextOffer = false;
      this.adoptBufferedCandidatesForEpoch(offerEpoch);

      await this.pc.setRemoteDescription(new RTCSessionDescription({ type: offer.type, sdp: offer.sdp }));

      // Ikat track audio & video murid ke transceiver yang terasosiasi dengan offer guru
      const transceivers = this.pc.getTransceivers ? this.pc.getTransceivers() : [];
      for (const t of transceivers) {
        const kind = t.receiver?.track?.kind || t.sender?.track?.kind;
        if (kind === 'audio') {
          try {
            t.direction = 'sendrecv';
          } catch {
            // abaikan jika browser tidak mengizinkan perubahan direction
          }
          this.audioSender = t.sender;
          if (this.audioTrack) {
            t.sender.setStreams?.(this.localStream);
            await t.sender.replaceTrack(this.audioTrack).catch(() => {});
          }
        } else if (kind === 'video') {
          try {
            t.direction = 'sendrecv';
          } catch {
            // abaikan
          }
          this.applyCodecPreferences(t);
          this.videoSender = t.sender;
          const activeVideo = this.screenStream?.getVideoTracks()[0] || this.cameraTrack;
          if (activeVideo) {
            t.sender.setStreams?.(this.localStream);
            await t.sender.replaceTrack(activeVideo).catch(() => {});
          }
        }
      }

      await this.flushPendingCandidates();

      const answer = await this.pc.createAnswer();
      const appliedAnswer = await this.setLocalDescriptionOptimized(answer);
      await this.applySenderEncodingParams();

      await updateLiveRoom(this.roomId, {
        status: 'active',
        studentUid: this.studentUid || null,
        answer: {
          type: appliedAnswer.type,
          sdp: appliedAnswer.sdp,
          epoch: offerEpoch
        }
      });
    }
  }

  setMicEnabled(enabled) {
    if (this.audioTrack) {
      this.audioTrack.enabled = Boolean(enabled);
    }
    this.sendData({
      type: 'media-state',
      micOn: Boolean(enabled),
      hasAudioTrack: Boolean(this.audioTrack && this.audioTrack.readyState === 'live')
    });
  }

  async setCamEnabled(enabled) {
    const on = Boolean(enabled);
    if (!on) {
      if (this.cameraTrack) {
        this.localStream.removeTrack(this.cameraTrack);
        this.cameraTrack.stop?.();
        this.cameraTrack = null;
      }
      if (!this.screenStream && this.videoSender) {
        await this.videoSender.replaceTrack(null).catch(() => {});
      }
      await this.applySenderEncodingParams();
      this.sendData({ type: 'media-state', camOn: false });
      return;
    }

    if (this.cameraTrack) {
      this.cameraTrack.enabled = true;
    }
    await this.applySenderEncodingParams();
    this.sendData({ type: 'media-state', camOn: Boolean(this.cameraTrack) });
  }

  async attachTrack(track) {
    if (!track) return;
    if (track.kind === 'video') {
      if ('contentHint' in track) track.contentHint = 'motion';
      if (this.cameraTrack && this.cameraTrack !== track) {
        this.localStream.removeTrack(this.cameraTrack);
        this.cameraTrack.stop?.();
      }
      this.cameraTrack = track;
      if (!this.localStream.getTracks().includes(track)) this.localStream.addTrack(track);
      if (!this.screenStream && this.videoSender) {
        this.videoSender.setStreams?.(this.localStream);
        await this.videoSender.replaceTrack(track).catch(() => {});
      }
      await this.applySenderEncodingParams();
      this.sendData({ type: 'media-state', camOn: true });
    } else if (track.kind === 'audio') {
      if (this.audioTrack && this.audioTrack !== track) {
        this.audioTrack.onended = null;
        this.localStream.removeTrack(this.audioTrack);
        this.audioTrack.stop?.();
      }
      this.audioTrack = track;
      this.bindAudioTrackMonitor(track);
      if (!this.localStream.getTracks().includes(track)) this.localStream.addTrack(track);
      if (this.audioSender) {
        this.audioSender.setStreams?.(this.localStream);
        await this.audioSender.replaceTrack(track).catch(() => {});
      }
      await this.applySenderEncodingParams();
      this.sendData({ type: 'media-state', micOn: true, hasAudioTrack: true });
    }
  }

  getConnectionDiagnostics() {
    const localAudio = this.localStream?.getAudioTracks?.().find((t) => t.readyState === 'live') || null;
    const localVideo = this.localStream?.getVideoTracks?.().find((t) => t.readyState === 'live') || null;
    const remoteAudio = this.remoteStream?.getAudioTracks?.().find((t) => t.readyState === 'live') || null;
    const remoteVideo = this.remoteStream?.getVideoTracks?.().find((t) => t.readyState === 'live') || null;
    return {
      hasLocalAudio: Boolean(localAudio),
      hasLocalVideo: Boolean(localVideo),
      hasRemoteAudio: Boolean(remoteAudio),
      hasRemoteVideo: Boolean(remoteVideo),
      localAudioMuted: Boolean(localAudio?.muted),
      remoteAudioMuted: Boolean(remoteAudio?.muted)
    };
  }

  async getSessionStats() {
    const empty = {
      localLevel: 0,
      remoteLevel: 0,
      totalBytes: this.cumulativeBytesOffset,
      txKbps: 0,
      rxKbps: 0,
      totalKbps: 0,
      rttMs: null,
      packetLossPct: 0,
      transportType: '...',
      videoWidth: 0,
      videoHeight: 0,
      videoFps: 0,
      audioBytesReceived: 0
    };
    if (!this.pc?.getStats || this.destroyed) {
      return empty;
    }

    try {
      const stats = await this.pc.getStats();
      let localLevel = 0;
      let remoteLevel = 0;
      let bytesSent = 0;
      let bytesReceived = 0;
      let audioBytesReceived = 0;
      let packetsLost = 0;
      let packetsReceived = 0;
      let videoWidth = 0;
      let videoHeight = 0;
      let videoFps = 0;

      const localCandidates = new Map();
      const remoteCandidates = new Map();
      const candidatePairs = [];
      let selectedPairId = '';

      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();

      stats.forEach((report) => {
        if (report.type === 'media-source' && report.kind === 'audio') {
          const raw = Number(report.audioLevel);
          if (Number.isFinite(raw)) {
            localLevel = Math.max(localLevel, Math.min(100, Math.round(raw * 260)));
          }
        }
        if (report.type === 'inbound-rtp') {
          if (Number.isFinite(Number(report.bytesReceived))) {
            bytesReceived += Number(report.bytesReceived);
          }
          if (Number.isFinite(Number(report.packetsLost))) {
            packetsLost += Math.max(0, Number(report.packetsLost));
          }
          if (Number.isFinite(Number(report.packetsReceived))) {
            packetsReceived += Math.max(0, Number(report.packetsReceived));
          }
          if (report.kind === 'audio') {
            if (Number.isFinite(Number(report.bytesReceived))) {
              audioBytesReceived += Number(report.bytesReceived);
            }
            if (Number.isFinite(Number(report.audioLevel))) {
              remoteLevel = Math.max(
                remoteLevel,
                Math.min(100, Math.round(Number(report.audioLevel) * 260))
              );
            } else if (Number.isFinite(Number(report.totalAudioEnergy))) {
              const energy = Number(report.totalAudioEnergy);
              if (this.lastRemoteEnergyAt > 0 && now > this.lastRemoteEnergyAt) {
                const dt = (now - this.lastRemoteEnergyAt) / 1000;
                const dEnergy = Math.max(0, energy - this.lastRemoteEnergy);
                const rms = Math.sqrt(dEnergy / Math.max(0.05, dt));
                remoteLevel = Math.max(remoteLevel, Math.min(100, Math.round(rms * 260)));
              }
              this.lastRemoteEnergy = energy;
              this.lastRemoteEnergyAt = now;
            }
          }
        }
        if (report.type === 'outbound-rtp') {
          if (Number.isFinite(Number(report.bytesSent))) {
            bytesSent += Number(report.bytesSent);
          }
          if (report.kind === 'video') {
            if (Number.isFinite(Number(report.frameWidth))) videoWidth = Number(report.frameWidth);
            if (Number.isFinite(Number(report.frameHeight))) videoHeight = Number(report.frameHeight);
            if (Number.isFinite(Number(report.framesPerSecond))) {
              videoFps = Math.round(Number(report.framesPerSecond));
            }
          }
        }
        if (report.type === 'data-channel') {
          if (Number.isFinite(Number(report.bytesSent))) bytesSent += Number(report.bytesSent);
          if (Number.isFinite(Number(report.bytesReceived))) bytesReceived += Number(report.bytesReceived);
        }
        if (report.type === 'transport' && report.selectedCandidatePairId) {
          selectedPairId = report.selectedCandidatePairId;
        }
        if (report.type === 'candidate-pair') {
          candidatePairs.push(report);
        }
        if (report.type === 'local-candidate') {
          localCandidates.set(report.id, report);
        }
        if (report.type === 'remote-candidate') {
          remoteCandidates.set(report.id, report);
        }
      });

      const activePair =
        candidatePairs.find((p) => p.id === selectedPairId) ||
        candidatePairs.find((p) => p.nominated && p.state === 'succeeded') ||
        candidatePairs.find((p) => p.state === 'succeeded') ||
        null;

      let rttMs = null;
      let transportType = '...';
      if (activePair) {
        if (Number.isFinite(Number(activePair.currentRoundTripTime))) {
          rttMs = Math.round(Number(activePair.currentRoundTripTime) * 1000);
        }
        const lc = localCandidates.get(activePair.localCandidateId);
        const rc = remoteCandidates.get(activePair.remoteCandidateId);
        const isRelay = lc?.candidateType === 'relay' || rc?.candidateType === 'relay';
        transportType = isRelay ? 'TURN' : 'P2P';
      }

      const currentPcBytes = bytesSent + bytesReceived;
      this.lastPcBytes = currentPcBytes;
      const totalBytes = this.cumulativeBytesOffset + currentPcBytes;

      if (!this.prevRateSample) {
        this.prevRateSample = { now, bytesSent, bytesReceived, packetsLost, packetsReceived };
      } else if (now - this.prevRateSample.now >= 1500) {
        const dtSec = (now - this.prevRateSample.now) / 1000;
        const txKbps = Math.max(0, Math.round(((bytesSent - this.prevRateSample.bytesSent) * 8) / dtSec / 1000));
        const rxKbps = Math.max(0, Math.round(((bytesReceived - this.prevRateSample.bytesReceived) * 8) / dtSec / 1000));
        const dLost = Math.max(0, packetsLost - this.prevRateSample.packetsLost);
        const dRecv = Math.max(0, packetsReceived - this.prevRateSample.packetsReceived);
        const packetLossPct =
          dLost + dRecv > 0 ? Number(((dLost / (dLost + dRecv)) * 100).toFixed(1)) : 0;
        this.lastRateMetrics = { txKbps, rxKbps, packetLossPct };
        this.prevRateSample = { now, bytesSent, bytesReceived, packetsLost, packetsReceived };
      }

      const { txKbps, rxKbps, packetLossPct } = this.lastRateMetrics;

      return {
        localLevel,
        remoteLevel,
        totalBytes,
        txKbps,
        rxKbps,
        totalKbps: txKbps + rxKbps,
        rttMs,
        packetLossPct,
        transportType,
        videoWidth,
        videoHeight,
        videoFps,
        audioBytesReceived
      };
    } catch {
      return empty;
    }
  }

  async getAudioStats() {
    const stats = await this.getSessionStats();
    return { localLevel: stats.localLevel, remoteLevel: stats.remoteLevel };
  }

  async switchDevice({ videoDeviceId, audioDeviceId } = {}) {
    const preset = getQualityPreset(this.qualityMode);
    const cap = preset.capture || { width: 640, height: 360, frameRate: 15 };

    if (videoDeviceId && navigator.mediaDevices?.getUserMedia) {
      const vStream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: { exact: videoDeviceId },
          width: { ideal: cap.width },
          height: { ideal: cap.height },
          frameRate: { ideal: cap.frameRate, max: Math.max(24, cap.frameRate) }
        }
      });
      const newTrack = vStream.getVideoTracks()[0];
      if (newTrack) {
        newTrack.enabled = true;
        if ('contentHint' in newTrack) newTrack.contentHint = 'motion';
        if (this.cameraTrack) {
          this.localStream.removeTrack(this.cameraTrack);
          this.cameraTrack.stop();
        }
        this.cameraTrack = newTrack;
        this.localStream.addTrack(newTrack);
        if (!this.screenStream && this.videoSender) {
          await this.videoSender.replaceTrack(newTrack);
        }
        await this.applySenderEncodingParams();
      }
    }

    if (audioDeviceId && navigator.mediaDevices?.getUserMedia) {
      let aStream;
      try {
        aStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            deviceId: { exact: audioDeviceId },
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      } catch {
        aStream = await navigator.mediaDevices.getUserMedia({
          audio: { deviceId: { ideal: audioDeviceId } }
        });
      }
      const newAudio = aStream.getAudioTracks()[0];
      if (newAudio) {
        const wasEnabled = this.audioTrack ? this.audioTrack.enabled : true;
        newAudio.enabled = wasEnabled;
        if (this.audioTrack) {
          this.audioTrack.onended = null;
          this.localStream.removeTrack(this.audioTrack);
          this.audioTrack.stop();
        }
        this.audioTrack = newAudio;
        this.bindAudioTrackMonitor(newAudio);
        this.localStream.addTrack(newAudio);
        if (this.audioSender) {
          this.audioSender.setStreams?.(this.localStream);
          await this.audioSender.replaceTrack(newAudio);
        }
        await this.applySenderEncodingParams();
        this.sendData({
          type: 'media-state',
          micOn: wasEnabled,
          hasAudioTrack: newAudio.readyState === 'live'
        });
      }
    }

    return this.localStream;
  }

  async startScreenShare(onEndedCallback) {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      throw new Error('Perangkat atau browser ini belum mendukung berbagi layar.');
    }
    const screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: {
        cursor: 'always',
        width: { max: 1440 },
        height: { max: 900 },
        frameRate: { ideal: 6, max: 10 }
      },
      audio: false
    });
    const screenTrack = screenStream.getVideoTracks()[0];
    if (!screenTrack) {
      throw new Error('Tidak ada layar yang dipilih.');
    }
    if ('contentHint' in screenTrack) {
      screenTrack.contentHint = 'detail';
    }
    this.screenStream = screenStream;
    if (this.videoSender) {
      await this.videoSender.replaceTrack(screenTrack);
    }
    await this.applySenderEncodingParams();
    screenTrack.onended = () => {
      this.stopScreenShare().finally(() => {
        if (onEndedCallback) onEndedCallback();
      });
    };
    this.sendData({ type: 'media-state', screenSharing: true });
    return screenStream;
  }

  async stopScreenShare() {
    if (this.screenStream) {
      this.screenStream.getTracks().forEach((t) => t.stop());
      this.screenStream = null;
    }
    if (this.videoSender) {
      await this.videoSender.replaceTrack(this.cameraTrack || null).catch(() => {});
    }
    await this.applySenderEncodingParams();
    this.sendData({ type: 'media-state', screenSharing: false });
  }

  sendData(payload) {
    if (!this.dc || this.dc.readyState !== 'open') return false;
    try {
      const encoded = JSON.stringify(payload);
      if (encoded.length <= DATA_CHUNK_MAX_CHARS) {
        this.dc.send(encoded);
        return true;
      }
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const total = Math.ceil(encoded.length / DATA_CHUNK_MAX_CHARS);
      const packets = [];
      for (let idx = 0; idx < total; idx++) {
        const chunk = encoded.slice(idx * DATA_CHUNK_MAX_CHARS, (idx + 1) * DATA_CHUNK_MAX_CHARS);
        packets.push(JSON.stringify({ __dutaChunk: { id, idx, total, data: chunk } }));
      }

      if ((this.dc.bufferedAmount || 0) <= DC_HIGH_WATERMARK_BYTES && packets.length <= 4) {
        for (const pkt of packets) {
          this.dc.send(pkt);
        }
        return true;
      }

      this.chunkChain = this.chunkChain.then(async () => {
        for (const pkt of packets) {
          if (this.destroyed || !this.dc || this.dc.readyState !== 'open') return;
          while ((this.dc.bufferedAmount || 0) > DC_HIGH_WATERMARK_BYTES) {
            await new Promise((resolve) => setTimeout(resolve, 24));
            if (this.destroyed || !this.dc || this.dc.readyState !== 'open') return;
          }
          this.dc.send(pkt);
        }
      }).catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.audioTrack) {
      this.audioTrack.onended = null;
    }
    if (this.disconnectTimer) {
      clearTimeout(this.disconnectTimer);
      this.disconnectTimer = null;
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.networkTimer) {
      clearTimeout(this.networkTimer);
      this.networkTimer = null;
    }
    if (this.encodingSettleTimer) {
      clearTimeout(this.encodingSettleTimer);
      this.encodingSettleTimer = null;
    }
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('online', this.handleNetworkShift);
    }
    if (typeof navigator !== 'undefined' && navigator.connection?.removeEventListener) {
      navigator.connection.removeEventListener('change', this.handleNetworkShift);
    }
    this.unsubCandidates();
    if (this.screenStream) {
      this.screenStream.getTracks().forEach((t) => t.stop());
      this.screenStream = null;
    }
    if (this.dc) {
      try {
        this.dc.close();
      } catch {
        // ignore
      }
      this.dc = null;
    }
    if (this.pc) {
      try {
        this.pc.close();
      } catch {
        // ignore
      }
      this.pc = null;
    }
  }
}
