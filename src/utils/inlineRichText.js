/**
 * Parser teks inline rekursif (Markdown + inline LaTeX `$...$` + tautan internal opsional).
 * Dipakai bersama oleh `MathText`, `AiAssistantWidget`, dan `scripts/prerender.mjs`
 * agar kasus bersarang seperti `*(Sumber: [Bab 3](/ipa/...))*`,
 * `*(Catatan: jika $a = 1$)*`, `***Zea mays***`, dan `**teks (*miring*)**`
 * ter-render konsisten tanpa merusak `$t^*$`, `2 * 3 * 4`, `r1*r2`, atau `send_packet`.
 */

const MAX_DEPTH = 4;
const INTERNAL_LINK_RE = /^\[([^\]]+)\]\((\/[^)\s]+)\)/;

function isAlphaNum(ch) {
  return Boolean(ch) && /[A-Za-z0-9]/.test(ch);
}

function isWhitespace(ch) {
  return !ch || /\s/.test(ch);
}

function findClosingDollar(str, start) {
  if (str[start] !== '$' || str[start + 1] === '$') return -1;
  for (let k = start + 1; k < str.length; k += 1) {
    if (str[k] === '$' && str[k - 1] !== '\\') {
      return k > start + 1 ? k : -1;
    }
  }
  return -1;
}

function findClosingBacktick(str, start) {
  if (str[start] !== '`') return -1;
  const k = str.indexOf('`', start + 1);
  return k > start + 1 ? k : -1;
}

function matchInternalLink(str, start) {
  if (str[start] !== '[') return null;
  const match = str.slice(start).match(INTERNAL_LINK_RE);
  if (!match) return null;
  return { label: match[1], to: match[2], length: match[0].length };
}

function skipAtomic(str, idx, allowLinks) {
  if (str[idx] === '$') {
    const close = findClosingDollar(str, idx);
    if (close !== -1) return close + 1;
  }
  if (str[idx] === '`') {
    const close = findClosingBacktick(str, idx);
    if (close !== -1) return close + 1;
  }
  if (allowLinks && str[idx] === '[') {
    const link = matchInternalLink(str, idx);
    if (link) return idx + link.length;
  }
  return -1;
}

function findClosingTripleStar(str, start, allowLinks) {
  for (let k = start; k <= str.length - 3; ) {
    const next = skipAtomic(str, k, allowLinks);
    if (next !== -1) {
      k = next;
      continue;
    }
    if (str.startsWith('***', k) && !isWhitespace(str[k - 1])) {
      return k;
    }
    k += 1;
  }
  return -1;
}

function findClosingDoubleStar(str, start, allowLinks) {
  let singleStarCount = 0;
  for (let k = start; k <= str.length - 2; ) {
    const next = skipAtomic(str, k, allowLinks);
    if (next !== -1) {
      k = next;
      continue;
    }
    if (str.startsWith('***', k)) {
      if (!isWhitespace(str[k - 1])) {
        return singleStarCount % 2 === 1 ? k + 1 : k;
      }
      k += 3;
      continue;
    }
    if (str.startsWith('**', k)) {
      if (!isWhitespace(str[k - 1])) {
        return k;
      }
      k += 2;
      continue;
    }
    if (str[k] === '*') {
      const intra = isAlphaNum(str[k - 1]) && isAlphaNum(str[k + 1]);
      const spaced = isWhitespace(str[k - 1]) && isWhitespace(str[k + 1]);
      if (!intra && !spaced) singleStarCount += 1;
    }
    k += 1;
  }
  return -1;
}

function findClosingSingleStar(str, start, allowLinks) {
  for (let k = start; k < str.length; ) {
    const next = skipAtomic(str, k, allowLinks);
    if (next !== -1) {
      k = next;
      continue;
    }
    if (str.startsWith('***', k)) {
      if (!isWhitespace(str[k - 1])) return k;
      k += 3;
      continue;
    }
    if (str.startsWith('**', k)) {
      k += 2;
      continue;
    }
    if (str[k] === '*') {
      const intra = isAlphaNum(str[k - 1]) && isAlphaNum(str[k + 1]);
      if (!intra && !isWhitespace(str[k - 1])) return k;
    }
    k += 1;
  }
  return -1;
}

function findClosingUnderscore(str, start, allowLinks) {
  for (let k = start; k < str.length; ) {
    const next = skipAtomic(str, k, allowLinks);
    if (next !== -1) {
      k = next;
      continue;
    }
    if (str[k] === '_' && !isWhitespace(str[k - 1]) && !isAlphaNum(str[k + 1])) {
      return k;
    }
    k += 1;
  }
  return -1;
}

function pushText(tokens, value) {
  if (!value) return;
  const last = tokens[tokens.length - 1];
  if (last && last.type === 'text') {
    last.value += value;
  } else {
    tokens.push({ type: 'text', value });
  }
}

export function parseInlineTokens(input, options = {}, depth = 0) {
  const str = String(input ?? '');
  if (!str) return [];
  const allowLinks = Boolean(options.allowLinks);
  const canRecurse = depth < MAX_DEPTH;
  const tokens = [];

  for (let i = 0; i < str.length; ) {
    const ch = str[i];

    // 1. Inline math `$...$` bersifat atomik (abaikan `*`, `_`, `[` di dalamnya).
    if (ch === '$') {
      const close = findClosingDollar(str, i);
      if (close !== -1) {
        tokens.push({ type: 'math-inline', content: str.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }

    // 2. Kode sebaris `` `...` `` bersifat atomik.
    if (ch === '`') {
      const close = findClosingBacktick(str, i);
      if (close !== -1) {
        tokens.push({ type: 'code', content: str.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }

    // 3. Tautan internal `[label](/path)` (khusus AI chat).
    if (allowLinks && ch === '[') {
      const link = matchInternalLink(str, i);
      if (link) {
        tokens.push({
          type: 'link',
          to: link.to,
          children: canRecurse
            ? parseInlineTokens(link.label, { allowLinks: false }, depth + 1)
            : [{ type: 'text', value: link.label }]
        });
        i += link.length;
        continue;
      }
    }

    // 4. Tebal + miring `***...***`.
    if (canRecurse && str.startsWith('***', i) && !isWhitespace(str[i + 3]) && str[i + 3] !== '*') {
      const close = findClosingTripleStar(str, i + 3, allowLinks);
      if (close > i + 3) {
        tokens.push({
          type: 'bold-italic',
          children: parseInlineTokens(str.slice(i + 3, close), { allowLinks }, depth + 1)
        });
        i = close + 3;
        continue;
      }
    }

    // 5. Tebal `**...**`.
    if (canRecurse && str.startsWith('**', i) && !isWhitespace(str[i + 2]) && str[i + 2] !== '*') {
      const close = findClosingDoubleStar(str, i + 2, allowLinks);
      if (close > i + 2) {
        tokens.push({
          type: 'bold',
          children: parseInlineTokens(str.slice(i + 2, close), { allowLinks }, depth + 1)
        });
        i = close + 2;
        continue;
      }
    }

    // 6. Miring `*...*` (lindungi perkalian `2 * 3 * 4` dan `r1*r2`).
    if (
      canRecurse &&
      ch === '*' &&
      str[i + 1] !== '*' &&
      !isWhitespace(str[i + 1]) &&
      !(isAlphaNum(str[i - 1]) && isAlphaNum(str[i + 1]))
    ) {
      const close = findClosingSingleStar(str, i + 1, allowLinks);
      if (close > i + 1) {
        tokens.push({
          type: 'italic',
          children: parseInlineTokens(str.slice(i + 1, close), { allowLinks }, depth + 1)
        });
        i = close + 1;
        continue;
      }
    }

    // 7. Miring `_..._` dengan batas kata (lindungi `send_packet`, `foo_bar`).
    if (
      canRecurse &&
      ch === '_' &&
      !isAlphaNum(str[i - 1]) &&
      str[i + 1] !== '_' &&
      !isWhitespace(str[i + 1])
    ) {
      const close = findClosingUnderscore(str, i + 1, allowLinks);
      if (close > i + 1) {
        tokens.push({
          type: 'italic',
          children: parseInlineTokens(str.slice(i + 1, close), { allowLinks }, depth + 1)
        });
        i = close + 1;
        continue;
      }
    }

    pushText(tokens, ch);
    i += 1;
  }

  return tokens;
}
