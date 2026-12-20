import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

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

      // Pisahkan teks berdasarkan pola $...$ atau $$...$$
      const regex = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;
      const parts = segment.split(regex);

      parts.forEach((part, index) => {
        if (!part) return;
        const keyBase = `${segIdx}-${index}`;

        if (part.startsWith("$$") && part.endsWith("$$")) {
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

        if (part.startsWith("$") && part.endsWith("$")) {
          const mathContent = part.slice(1, -1).trim();
          try {
            const html = katex.renderToString(mathContent, {
              displayMode: false,
              throwOnError: false,
              strict: 'ignore'
            });
            elements.push(
              <span
                key={`math-inline-${keyBase}`}
                className="inline-block px-0.5"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            elements.push(<code key={keyBase} className="text-red-500">{part}</code>);
          }
          return;
        }

        // Teks biasa: tangani baris baru (\n), penebalan **teks**, miring *teks*, dan kode sebaris `kode`
        const lines = part.split("\n");
        elements.push(
          <span key={`text-${keyBase}`}>
            {lines.map((line, lIdx) => {
              const segments = line.split(/(\*\*[^*\n]+?\*\*|`[^`\n]+?`|\*[^\s*\n](?:[^*\n]*?[^\s*\n])?\*)/g);
              return (
                <React.Fragment key={lIdx}>
                  {segments.map((seg, sIdx) => {
                    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
                      return (
                        <strong key={sIdx} style={{ fontWeight: 700, color: 'inherit' }}>
                          {seg.slice(2, -2)}
                        </strong>
                      );
                    }
                    if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
                      return (
                        <code key={sIdx} className="math-inline-code">
                          {seg.slice(1, -1)}
                        </code>
                      );
                    }
                    if (!seg.startsWith("**") && seg.startsWith("*") && seg.endsWith("*") && seg.length > 2) {
                      return <em key={sIdx}>{seg.slice(1, -1)}</em>;
                    }
                    return <React.Fragment key={sIdx}>{seg}</React.Fragment>;
                  })}
                  {lIdx < lines.length - 1 && <br />}
                </React.Fragment>
              );
            })}
          </span>
        );
      });
    });

    return elements;
  }, [text, containsCodeBlock]);

  return <Wrapper className={`math-rendered-content ${className}`}>{renderedElements}</Wrapper>;
}

export default MathText;
