import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text?: string | number | null;
  className?: string;
}

/**
 * Normalizes common PDF-extracted LaTeX quirks before passing to KaTeX.
 */
function sanitizeLatex(tex: string): string {
  let out = tex
    .replace(/\u0000/g, '')
    .replace(/\\(huge|Huge|LARGE|Large|large|small|tiny)\b/g, '')
    .replace(/\\stackrel\s*\{\s*\+\s*\\quad\s*\}/g, '\\stackrel{+}')
    .replace(/\\stackrel\s*\{\s*-\s*\\quad\s*\}/g, '\\stackrel{-}');

  // Balance unclosed curly braces so KaTeX does not emit parse errors
  let depth = 0;
  let balanced = '';
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (ch === '{' && out[i - 1] !== '\\') {
      depth++;
      balanced += ch;
    } else if (ch === '}' && out[i - 1] !== '\\') {
      if (depth > 0) {
        depth--;
        balanced += ch;
      }
    } else {
      balanced += ch;
    }
  }
  while (depth > 0) {
    balanced += '}';
    depth--;
  }
  return balanced.trim();
}

/**
 * Renders plain-text math expressions with clean <sup> and <sub> elements
 * (e.g. [P A^(1/2) T^(-1)], P^2, 10^-3, v_rms, K_sp, H_2O) without ever
 * throwing or showing raw ^ / _ syntax.
 */
function renderPlainMath(text: string, keyPrefix: string): React.ReactNode[] {
  // Strip any stray LaTeX delimiters if fallback was triggered
  const cleaned = text.replace(/\u0000/g, '');
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = '';
  let partIdx = 0;

  const flushBuf = () => {
    if (buf) {
      nodes.push(buf);
      buf = '';
    }
  };

  while (i < cleaned.length) {
    const ch = cleaned[i];
    const prev = i > 0 ? cleaned[i - 1] : '';
    const next = i + 1 < cleaned.length ? cleaned[i + 1] : '';

    // Superscript: ^(...) or ^{...} or ^token (never when followed by whitespace)
    if (ch === '^' && next && !/\s/.test(next)) {
      if (next === '(' || next === '{') {
        const closeChar = next === '(' ? ')' : '}';
        let depth = 1;
        let j = i + 2;
        while (j < cleaned.length && depth > 0) {
          if (cleaned[j] === next) depth++;
          else if (cleaned[j] === closeChar) depth--;
          j++;
        }
        if (depth === 0) {
          const inner = cleaned.slice(i + 2, j - 1);
          if (inner.length > 0) {
            flushBuf();
            nodes.push(
              <sup key={`${keyPrefix}-sup-${partIdx++}`} className="text-[0.75em] leading-none font-semibold">
                {renderPlainMath(inner, `${keyPrefix}-si-${partIdx}`)}
              </sup>
            );
            i = j;
            continue;
          }
        }
      } else {
        // Match ^-3, ^2, ^2+, ^n, ^th, ^x, etc.
        const m = cleaned.slice(i + 1).match(/^([+-]?\d+[+-]?|[A-Za-z][+-]?)/);
        if (m) {
          flushBuf();
          nodes.push(
            <sup key={`${keyPrefix}-sup-${partIdx++}`} className="text-[0.75em] leading-none font-semibold">
              {m[1]}
            </sup>
          );
          i += 1 + m[1].length;
          continue;
        }
      }
    }

    // Subscript: _(...) or _{...} or _token after an alphanumeric/closing-bracket char
    // Never treat ___ (2+ underscores) as subscript.
    if (
      ch === '_' &&
      next &&
      next !== '_' &&
      prev !== '_' &&
      !/\s/.test(next) &&
      /[A-Za-z0-9)\]}]/.test(prev)
    ) {
      if (next === '(' || next === '{') {
        const closeChar = next === '(' ? ')' : '}';
        let depth = 1;
        let j = i + 2;
        while (j < cleaned.length && depth > 0) {
          if (cleaned[j] === next) depth++;
          else if (cleaned[j] === closeChar) depth--;
          j++;
        }
        if (depth === 0) {
          const inner = cleaned.slice(i + 2, j - 1);
          if (inner.length > 0) {
            flushBuf();
            nodes.push(
              <sub key={`${keyPrefix}-sub-${partIdx++}`} className="text-[0.75em] leading-none font-semibold">
                {renderPlainMath(inner, `${keyPrefix}-bi-${partIdx}`)}
              </sub>
            );
            i = j;
            continue;
          }
        }
      } else {
        // Match _2 (so H_2O -> H₂O), _0, _rms, _sp, _enclosed, _max, _n
        const m = cleaned.slice(i + 1).match(/^(\d+|[A-Za-z]{1,10})/);
        if (m) {
          flushBuf();
          nodes.push(
            <sub key={`${keyPrefix}-sub-${partIdx++}`} className="text-[0.75em] leading-none font-semibold">
              {m[1]}
            </sub>
          );
          i += 1 + m[1].length;
          continue;
        }
      }
    }

    buf += ch;
    i++;
  }

  flushBuf();
  return nodes;
}

function renderLatexSegment(tex: string, displayMode: boolean, key: string): React.ReactNode {
  const sanitized = sanitizeLatex(tex);
  try {
    const html = katex.renderToString(sanitized, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      output: 'html',
    });
    if (!html.includes('katex-error')) {
      return (
        <span
          key={key}
          className={displayMode ? 'block my-2 overflow-x-auto' : 'inline-block align-baseline'}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
  } catch {
    // Fallback below
  }
  // Safe fallback if LaTeX from PDF extraction was malformed
  const fallback = sanitized
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\leftarrow/g, '←')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\pm/g, '±')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\infty/g, '∞')
    .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1/$2)')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return <React.Fragment key={key}>{renderPlainMath(fallback, key)}</React.Fragment>;
}

/**
 * Renders question prompts, options, answers, and explanations with full KaTeX LaTeX support
 * and automatic superscript/subscript formatting for plain-text scientific notation.
 */
export const MathText: React.FC<MathTextProps> = React.memo(({ text, className }) => {
  if (text === undefined || text === null) return null;
  const raw = String(text)
    // Ensure a space after a sentence period before a Capitalized word (without touching decimals or abbreviations)
    .replace(/([a-z0-9)\]}])\.(?=[A-Z])/g, '$1. ');
  if (!raw) return null;

  // Match $$...$$ (display) or $...$ (inline, single-line, non-empty)
  const tokenRe = /\$\$([\s\S]+?)\$\$|\$([^\n$]+?)\$/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let segIdx = 0;

  while ((match = tokenRe.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`t-${segIdx++}`}>
          {renderPlainMath(raw.slice(lastIndex, match.index), `p-${segIdx}`)}
        </React.Fragment>
      );
    }
    if (match[1] !== undefined) {
      parts.push(renderLatexSegment(match[1], true, `kd-${segIdx++}`));
    } else if (match[2] !== undefined) {
      parts.push(renderLatexSegment(match[2], false, `ki-${segIdx++}`));
    }
    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < raw.length) {
    parts.push(
      <React.Fragment key={`t-${segIdx++}`}>
        {renderPlainMath(raw.slice(lastIndex), `p-${segIdx}`)}
      </React.Fragment>
    );
  }

  return className ? <span className={className}>{parts}</span> : <>{parts}</>;
});

MathText.displayName = 'MathText';
