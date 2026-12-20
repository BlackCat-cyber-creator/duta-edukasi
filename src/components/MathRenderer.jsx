import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { parseInlineTokens } from '../utils/inlineRichText';

function renderInlineKatex(mathContent, key) {
  try {
    const html = katex.renderToString(mathContent.trim(), {
      displayMode: false,
      throwOnError: false,
      strict: 'ignore'
    });
    return (
      <span
        key={key}
        className="inline-block px-0.5"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code key={key} className="text-red-500">${mathContent}$</code>;
  }
}

function renderRichTokens(tokens, keyPrefix) {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.type === 'math-inline') {
      return renderInlineKatex(token.content, key);
    }
    if (token.type === 'code') {
      return <code key={key} className="math-inline-code">{token.content}</code>;
    }
    if (token.type === 'bold-italic') {
      return (
        <strong key={key} style={{ fontWeight: 700, color: 'inherit' }}>
          <em>{renderRichTokens(token.children, key)}</em>
        </strong>
      );
    }
    if (token.type === 'bold') {
      return (
        <strong key={key} style={{ fontWeight: 700, color: 'inherit' }}>
          {renderRichTokens(token.children, key)}
        </strong>
      );
    }
    if (token.type === 'italic') {
      return <em key={key}>{renderRichTokens(token.children, key)}</em>;
    }
    return <React.Fragment key={key}>{token.value}</React.Fragment>;
  });
}

/**
 * Komponen MathRenderer:
 * Mengurai string yang berisi kombinasi teks dan rumus matematika LaTeX:
 * - $rumus$ -> inline math
 * - $$rumus$$ -> display/block math
 * Aman dari error parsing dan mempertahankan baris baru.
 */
export function MathText({ text = "", className = "", as = null }) {
  const containsBlockMath = typeof text === "string" && text.includes("$$");
  const containsCodeBlock = typeof text === "string" && /```[^\n`]*\n[\s\S]*?```/.test(text);
  const Wrapper = as || (containsBlockMath || containsCodeBlock ? "div" : "span");

  const renderedElements = useMemo(() => {
    if (!text || typeof text !== "string") return null;

    let processedText = text;
    // Auto-detect: Jika teks mengandung perintah LaTeX atau notasi matematika (pangkat, indeks, simbol) tanpa $
    const hasDelimiters = /\$[\s\S]*?\$|\$\$[\s\S]*?\$\$/.test(processedText);

    if (!containsCodeBlock && !hasDelimiters && !processedText.includes("`")) {
      const hasLatexCommand = /\\[a-zA-Z]+/.test(processedText);
      const hasMathExp = /[\^_]\{?[0-9a-zA-Z+-]+\}?/.test(processedText);
      if (hasLatexCommand || hasMathExp) {
        processedText = `$${processedText}$`;
      }
    }

    const codeSplit = processedText.split(/(```[^\n`]*\n[\s\S]*?```)/g);
    const elements = [];

    codeSplit.forEach((segment, segIdx) => {
      if (!segment) return;

      if (segment.startsWith("```") && segment.endsWith("```")) {
        const codeBody = segment
          .replace(/^```[^\n]*\n?/, "")
          .replace(/\n?```$/, "");
        elements.push(
          <pre key={`code-block-${segIdx}`} className="math-code-block">
            <code>{codeBody}</code>
          </pre>
        );
        return;
      }

      // Pisahkan blok display math `$$...$$`, lalu urai teks inline secara rekursif
      const parts = segment.split(/(\$\$[\s\S]*?\$\$)/g);

      parts.forEach((part, index) => {
        if (!part) return;
        const keyBase = `${segIdx}-${index}`;

        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
          const mathContent = part.slice(2, -2).trim();
          try {
            const html = katex.renderToString(mathContent, {
              displayMode: true,
              throwOnError: false,
              strict: 'ignore'
            });
            elements.push(
              <div
                key={`math-block-${keyBase}`}
                className="my-2 overflow-x-auto text-center py-1"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            elements.push(<code key={keyBase} className="text-red-500">{part}</code>);
          }
          return;
        }

        const lines = part.split("\n");
        elements.push(
          <span key={`text-${keyBase}`}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {renderRichTokens(parseInlineTokens(line, { allowLinks: false }), `${keyBase}-${lIdx}`)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </span>
        );
      });
    });

    return elements;
  }, [text, containsCodeBlock]);

  return <Wrapper className={`math-rendered-content ${className}`}>{renderedElements}</Wrapper>;
}

export default MathText;
