import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, X, Send, ArrowRight, Lock, Loader2, RotateCcw } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getStudyState } from '../utils/progress';
import { getActiveAiPageContext } from '../utils/aiPageContext';
import { parseInlineTokens } from '../utils/inlineRichText';
import { MathText } from './MathRenderer';

function renderAiTokens(tokens, onNavigate, keyPrefix) {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.type === 'link') {
      return (
        <Link key={key} to={token.to} className="ai-inline-link" onClick={onNavigate}>
          {renderAiTokens(token.children, onNavigate, key)}
        </Link>
      );
    }
    if (token.type === 'math-inline') {
      return <MathText key={key} text={`$${token.content}$`} />;
    }
    if (token.type === 'code') {
      return <code key={key} className="math-inline-code">{token.content}</code>;
    }
    if (token.type === 'bold-italic') {
      return <strong key={key}><em>{renderAiTokens(token.children, onNavigate, key)}</em></strong>;
    }
    if (token.type === 'bold') {
      return <strong key={key}>{renderAiTokens(token.children, onNavigate, key)}</strong>;
    }
    if (token.type === 'italic') {
      return <em key={key}>{renderAiTokens(token.children, onNavigate, key)}</em>;
    }
    return <React.Fragment key={key}>{token.value}</React.Fragment>;
  });
}

function renderInlineMarkdown(text, onNavigate, keyPrefix = 'ai') {
  return renderAiTokens(parseInlineTokens(text, { allowLinks: true }), onNavigate, keyPrefix);
}

export function FormattedAiMessage({ text, onNavigate }) {
  const blocks = String(text || '').split(/(```[^\n`]*\n[\s\S]*?```|\$\$[\s\S]*?\$\$)/g);
  return (
    <div className="ai-msg-formatted">
      {blocks.map((block, bIdx) => {
        if (!block) return null;
        if (
          (block.startsWith('```') && block.endsWith('```')) ||
          (block.startsWith('$$') && block.endsWith('$$') && block.length > 4)
        ) {
          return <MathText key={`b-${bIdx}`} text={block} />;
        }
        const lines = block.split('\n');
        return lines.map((line, i) => {
          const key = `b-${bIdx}-l-${i}`;
          const trimmed = line.trim();
          if (!trimmed) {
            if (lines.length === 1) return null;
            return <div key={key} style={{ height: '0.35rem' }} />;
          }
          if (trimmed.startsWith('> ')) {
            return (
              <blockquote key={key} className="ai-msg-quote">
                {renderInlineMarkdown(trimmed.slice(2), onNavigate, key)}
              </blockquote>
            );
          }
          const headingMatch = trimmed.match(/^#{1,6}\s+(.*)$/);
          if (headingMatch) {
            return (
              <p key={key} className="ai-msg-line ai-msg-heading">
                <strong>{renderInlineMarkdown(headingMatch[1], onNavigate, key)}</strong>
              </p>
            );
          }
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            return (
              <div key={key} className="ai-msg-bullet">
                <span>•</span>
                <div>{renderInlineMarkdown(trimmed.slice(2), onNavigate, key)}</div>
              </div>
            );
          }
          return <p key={key} className="ai-msg-line">{renderInlineMarkdown(line, onNavigate, key)}</p>;
        });
      })}
    </div>
  );
}

function starterPromptsFor(pathname) {
  if (pathname.startsWith('/olimpiade')) {
    return [
      'Rekomendasikan latihan OSN dari tingkat dasar ke lanjut',
      'Apa bedanya AMC 8, AMC 10, dan SASMO?',
      'Paket olimpiade berbahasa Inggris apa yang cocok untuk SMP?'
    ];
  }
  if (pathname.startsWith('/paket-soal')) {
    return [
      'Carikan paket soal Fisika atau Kimia SMA',
      'Paket soal OSN Matematika terbaru ada apa saja?',
      'Rekomendasikan paket latihan lanjutan setelah ini'
    ];
  }
  return [
    'Buatkan jalur belajar Matematika SMP menuju OSN',
    'Di mana kumpulan rumus Fisika & Kimia SMA?',
    'Carikan latihan TKA dan pembahasan lengkap'
  ];
}

export function AiAssistantPanel({ embedded = false, onClose }) {
  const location = useLocation();
  const { isAuthenticated, displayName, getIdToken } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Halo${isAuthenticated ? ` ${displayName}` : ''}! Saya Asisten Belajar **Duta e-dukasi**. Tanyakan materi, rumus, atau paket soal olimpiade yang ingin kamu pelajari.`,
      recommendations: []
    }
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef(null);
  const abortRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, busy]);

  useEffect(() => () => {
    abortRef.current?.abort();
  }, []);

  if (!isAuthenticated) {
    return (
      <div className={`ai-panel ${embedded ? 'is-embedded' : ''}`}>
        <div className="ai-panel-head">
          <div className="ai-panel-title">
            <Sparkles size={16} />
            <strong>Asisten Belajar AI</strong>
          </div>
          {onClose && (
            <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Tutup asisten AI">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="ai-gate-box">
          <Lock size={26} style={{ color: 'var(--brand-navy)' }} />
          <h3>Masuk untuk Chat dengan Asisten AI</h3>
          <p>
            Daftar atau masuk gratis agar asisten AI dapat membaca target jenjangmu, melacak progres belajar,
            dan merekomendasikan materi serta paket soal yang paling pas.
          </p>
          <Link to="/akun" className="btn btn-royal" onClick={onClose} style={{ textDecoration: 'none', color: '#fff' }}>
            Masuk / Daftar Gratis <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  const cancelRequest = () => {
    if (!abortRef.current) return;
    requestIdRef.current += 1;
    abortRef.current.abort();
    abortRef.current = null;
    setBusy(false);
    setError('Permintaan dibatalkan.');
  };

  const sendHistory = async (nextHistory, { clearInput = false, forceRetry = false } = {}) => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    const controller = new AbortController();
    abortRef.current = controller;
    setError('');
    setMessages(nextHistory);
    if (clearInput) setInput('');
    setBusy(true);

    try {
      const token = await getIdToken();
      const study = getStudyState();
      const completedPaperIds = Object.entries(study.papers || {})
        .filter(([, v]) => v?.completed)
        .map(([id]) => id);
      const pageContext = getActiveAiPageContext(location.pathname);

      const { sendFirebaseAiChat, resetServerCooldown } = await import('../firebase/aiChat');
      if (forceRetry) resetServerCooldown();
      const data = await sendFirebaseAiChat({
        messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        userContext: {
          currentPath: location.pathname,
          targetLevel: study.profile?.targetLevel || '',
          targetCompetitions: study.profile?.targetCompetitions || [],
          completedPaperIds,
          ...pageContext
        },
        displayName,
        idToken: token || '',
        signal: controller.signal
      });

      if (requestIdRef.current !== requestId) return;
      if (data?.aborted) {
        setError('Permintaan dibatalkan.');
      } else if (!data.ok) {
        setError(data?.error || 'Asisten AI sedang sibuk. Coba sesaat lagi.');
      } else {
        if (data.warning) setError(data.warning);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: data.reply || 'Silakan jelajahi materi di portal.',
            recommendations: data.recommendations || [],
            mode: data.mode || 'gemini',
            model: data.model || ''
          }
        ]);
      }
    } catch {
      if (requestIdRef.current !== requestId) return;
      setError('Gagal terhubung ke layanan AI. Periksa koneksi internet Anda.');
    } finally {
      if (requestIdRef.current === requestId) {
        setBusy(false);
        abortRef.current = null;
      }
    }
  };

  const sendMessage = (textToSend) => {
    const clean = String(textToSend || '').trim();
    if (!clean || busy) return;
    const nextHistory = [...messages, { role: 'user', text: clean }];
    sendHistory(nextHistory, { clearInput: true });
  };

  const retryLastMessage = () => {
    if (busy) return;
    const lastUserIdx = [...messages].map((m) => m.role).lastIndexOf('user');
    if (lastUserIdx === -1) return;
    const retryHistory = messages.slice(0, lastUserIdx + 1);
    sendHistory(retryHistory, { forceRetry: true });
  };

  const resetChat = () => {
    if (busy) cancelRequest();
    setError('');
    setMessages((prev) => prev.slice(0, 1));
  };

  const starters = starterPromptsFor(location.pathname);

  return (
    <div className={`ai-panel ${embedded ? 'is-embedded' : ''}`}>
      <div className="ai-panel-head">
        <div className="ai-panel-title">
          <Sparkles size={16} />
          <strong>Asisten Belajar AI</strong>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          {messages.length > 1 && (
            <button type="button" className="btn btn-ghost" onClick={resetChat} aria-label="Mulai obrolan baru" title="Obrolan baru">
              <RotateCcw size={14} />
            </button>
          )}
          {onClose && (
            <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Tutup asisten AI">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="ai-messages" ref={listRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-bubble ${msg.role === 'user' ? 'is-user' : 'is-bot'}`}>
            {msg.role === 'user' ? (
              <span>{msg.text}</span>
            ) : (
              <>
                <FormattedAiMessage text={msg.text} onNavigate={onClose} />
                {msg.mode === 'catalog-fallback' && (
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Mode katalog lokal
                  </p>
                )}
                {msg.recommendations?.length > 0 && (
                  <div className="ai-rec-list">
                    {msg.recommendations.slice(0, 3).map((rec) => (
                      <Link key={rec.path} to={rec.path} className="ai-rec-chip" onClick={onClose}>
                        <span>{rec.title}</span>
                        <ArrowRight size={12} />
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
        {busy && (
          <div className="ai-bubble is-bot">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Loader2 size={14} className="spinner" /> Sedang menyiapkan jawaban...
              </span>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={cancelRequest}
                style={{
                  padding: '0.12rem 0.5rem',
                  fontSize: '0.72rem',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px'
                }}
              >
                Batalkan
              </button>
            </div>
          </div>
        )}
      </div>

      {messages.length <= 2 && (
        <div className="ai-starters">
          {starters.map((prompt) => (
            <button key={prompt} type="button" className="ai-starter-chip" onClick={() => sendMessage(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="ai-error">
          <span>{error}</span>
          {!busy && messages.some((m) => m.role === 'user') && (
            <button type="button" className="ai-retry-btn" onClick={retryLastMessage}>
              Coba lagi
            </button>
          )}
        </div>
      )}

      <form
        className="ai-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya materi, rumus, atau paket soal..."
          maxLength={500}
          disabled={busy}
        />
        <button type="submit" className="btn btn-royal" disabled={busy || !input.trim()} aria-label="Kirim">
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const { ensureAuthReady } = useAuth();

  const handleOpen = () => {
    ensureAuthReady();
    setOpen((prev) => {
      const next = !prev;
      if (next) setHasOpened(true);
      return next;
    });
  };

  return (
    <div className="ai-widget-root no-print">
      {hasOpened && (
        <div className={`ai-widget-drawer${open ? '' : ' is-hidden'}`} aria-hidden={!open}>
          <AiAssistantPanel onClose={() => setOpen(false)} />
        </div>
      )}
      <button
        type="button"
        className="ai-widget-fab"
        onClick={handleOpen}
        aria-expanded={open}
        aria-label="Buka Asisten Belajar AI"
      >
        <Sparkles size={17} />
        <span>Tanya AI</span>
      </button>
    </div>
  );
}

export default AiAssistantWidget;
