import type { ReactNode } from "react";
import katex from "katex";

const GREEK: Record<string, string> = {
  "θ": "\\theta",
  "Θ": "\\Theta",
  "α": "\\alpha",
  "β": "\\beta",
  "γ": "\\gamma",
  "μ": "\\mu",
  "λ": "\\lambda",
  "π": "\\pi",
  "ρ": "\\rho",
  "σ": "\\sigma",
  "∂": "\\partial",
  "φ": "\\phi",
  "ω": "\\omega",
  "τ": "\\tau",
  "δ": "\\delta",
  "ε": "\\epsilon",
  "ν": "\\nu",
};

const FUNCS: Record<string, string> = {
  exp: "\\exp",
  log: "\\log",
  ln: "\\ln",
  sin: "\\sin",
  cos: "\\cos",
  max: "\\max",
  min: "\\min",
};

const ROMAN = new Set(["tf", "df", "idf", "dist", "outdeg", "count", "parent", "speedup"]);
const ITALIC_PAIR = new Set(["dx", "dy", "dz", "dw", "da", "dt"]);
const GLUE = new Set([...Object.keys(FUNCS), ...ROMAN, "sqrt", "min", "max"]);

const OPS = new Set(["+", "−", "-", "–", "—", "·", "×", "*", "=", "→", "←", "≈", "≠", "≤", "≥", "±", "∪", "∩", "∈"]);

type Atom = { latex: string; next: number; plain?: boolean };

function normalizeExpr(raw: string) {
  return raw
    .replace(/log₂/g, "log_2")
    .replace(/log2/g, "log_2")
    .replace(/₂/g, "_2")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/\^\(([^)]+)\)/g, "^{($1)}")
    .replace(/∑/g, "Σ")
    .replace(/Σ_([A-Za-z])(?!\{)/g, "Σ_{$1}")
    .replace(/([θΘαβμσλ∂wxyha])(\d)/g, "$1_$2");
}

function looksLikeMath(expr: string) {
  const long = (expr.match(/[A-Za-z]{4,}/g) ?? []).filter((word) => !GLUE.has(word));
  if (long.length >= 2 && !/[Σ∑θΘσαβμλ∂φωα√_^²]/.test(expr)) return false;
  if (/[Σ∑√θΘσαβγλμπ∂φω²₂^_]|sqrt\{|:=/.test(expr)) return true;
  if (/\|[^|\s][^|]*\|/.test(expr) && long.length === 0) return true;
  if (/[∪∩·×≥≤≠]/.test(expr)) return true;
  if (/(?:\d|\))\s*\/\s*(?:\d|\()/.test(expr) || /[A-Za-z0-9]\s*\/\s*\(/.test(expr)) return true;
  if (/(?:^|[^A-Za-z])[wxyzha]\d/.test(expr) && long.length === 0) return true;
  if (/[A-Za-z]\([^)\n]{0,48}\)/.test(expr) && long.length === 0 && expr.length < 120) return true;
  if (/=/.test(expr) && long.length === 0 && expr.length < 160) return true;
  return false;
}

function opAt(input: string, index: number) {
  if (input.startsWith(":=", index)) return ":=";
  const char = input[index];
  if (char && OPS.has(char)) return char;
  if (char === "/") return "/";
  return null;
}

function opLatex(op: string) {
  const map: Record<string, string> = {
    "−": "-",
    "–": "-",
    "—": "-",
    "·": "\\cdot",
    "×": "\\times",
    "*": "\\cdot",
    "→": "\\to",
    "←": "\\leftarrow",
    "≈": "\\approx",
    "≠": "\\neq",
    "≤": "\\leq",
    "≥": "\\geq",
    "±": "\\pm",
    "∪": "\\cup",
    "∩": "\\cap",
    "∈": "\\in",
    ":=": ":=",
  };
  return map[op] ?? op;
}

function readBrace(input: string, index: number) {
  let depth = 0;
  for (let cursor = index; cursor < input.length; cursor++) {
    if (input[cursor] === "{") depth += 1;
    else if (input[cursor] === "}") {
      depth -= 1;
      if (depth === 0) return { inner: input.slice(index + 1, cursor), next: cursor + 1 };
    }
  }
  return { inner: input.slice(index + 1), next: input.length };
}

function readParen(input: string, index: number) {
  let depth = 0;
  for (let cursor = index; cursor < input.length; cursor++) {
    if (input[cursor] === "(") depth += 1;
    else if (input[cursor] === ")") {
      depth -= 1;
      if (depth === 0) return { inner: input.slice(index + 1, cursor), next: cursor + 1 };
    }
  }
  return { inner: input.slice(index + 1), next: input.length };
}

function readAbs(input: string, index: number) {
  let depth = 0;
  for (let cursor = index + 1; cursor < input.length; cursor++) {
    if (input[cursor] === "(") depth += 1;
    else if (input[cursor] === ")") depth -= 1;
    else if (input[cursor] === "|" && depth === 0) {
      return { inner: input.slice(index + 1, cursor), next: cursor + 1, found: true };
    }
  }
  return { inner: "", next: index + 1, found: false };
}

function readScripts(input: string, index: number) {
  let sub = "";
  let sup = "";
  let cursor = index;
  for (let guard = 0; guard < 2; guard++) {
    if (input[cursor] !== "_" && input[cursor] !== "^") break;
    const kind = input[cursor];
    cursor += 1;
    let inner = "";
    if (input[cursor] === "{") {
      const brace = readBrace(input, cursor);
      inner = brace.inner;
      cursor = brace.next;
    } else if (input[cursor]) {
      inner = input[cursor];
      cursor += 1;
    }
    if (kind === "_") sub = inner;
    else sup = inner;
  }
  return { sub, sup, next: cursor };
}

function isBaseChar(char: string) {
  return /[A-Za-z0-9']/.test(char) || Object.prototype.hasOwnProperty.call(GREEK, char);
}

function scriptOf(sub: string, sup: string) {
  const subLatex = sub ? `_{${renderLatex(sub)}}` : "";
  const supLatex = sup ? `^{${renderLatex(sup)}}` : "";
  return subLatex + supLatex;
}

function emitWord(word: string): string {
  if (word.endsWith("'")) return `${emitWord(word.slice(0, -1))}'`;
  const mixed = word.match(/^(\d+(?:\.\d+)?)(.+)$/);
  if (mixed) return mixed[1] + emitWord(mixed[2]);
  if (/^\d+(?:\.\d+)?$/.test(word)) return word;
  if ([...word].some((char) => GREEK[char])) {
    return [...word]
      .map((char) => (GREEK[char] ? `${GREEK[char]} ` : char))
      .join("")
      .trim();
  }
  if (ITALIC_PAIR.has(word)) return word;
  if (word.length === 1) return word;
  if (FUNCS[word]) return FUNCS[word];
  if (ROMAN.has(word) || /^[A-Z]{2,5}$/.test(word)) return `\\mathrm{${word}}`;
  if (word.length >= 2) return `\\text{${word}}`;
  return word;
}

function isSingleFrac(latex: string) {
  if (!latex.startsWith("\\frac{")) return false;
  let index = 5;
  for (let group = 0; group < 2; group++) {
    if (latex[index] !== "{") return false;
    let depth = 0;
    for (; index < latex.length; index++) {
      if (latex[index] === "{") depth += 1;
      else if (latex[index] === "}") {
        depth -= 1;
        if (depth === 0) {
          index += 1;
          break;
        }
      }
    }
  }
  return index === latex.length;
}

function tidy(latex: string) {
  const spaced = latex
    .replace(/\\frac\{\\left\(([^()]*)\\right\)\}\{/g, "\\frac{$1}{")
    .replace(/\^\{\\left\(([^()]*)\\right\)\}/g, "^{($1)}")
    .replace(/_\{\\left\(([^()]*)\\right\)\}/g, "_{($1)}")
    .replace(/\^\{\(- ?([^{}]+)\)\}/g, "^{-$1}")
    .replace(/\(- /g, "(-");
  return spaced.replace(/\\frac\{([^{}]*)\}\{\\left\(([\s\S]*?)\\right\)\}/g, (all, num, den) => {
    if (den.includes("\\left") || den.includes("\\right")) return all;
    return `\\frac{${num}}{${den}}`;
  });
}

function readAtom(input: string, index: number): Atom {
  let cursor = index;
  while (input[cursor] === " ") cursor += 1;
  if (cursor >= input.length) return { latex: "", next: cursor };

  if (input.startsWith("sqrt{", cursor)) {
    const body = readBrace(input, cursor + 4);
    const scripts = readScripts(input, body.next);
    return { latex: `\\sqrt{${renderLatex(body.inner)}}${scriptOf(scripts.sub, scripts.sup)}`, next: scripts.next };
  }

  if (input[cursor] === "(") {
    const group = readParen(input, cursor);
    const inner = renderLatex(group.inner);
    const scripts = readScripts(input, group.next);
    const wrapped = !scripts.sub && !scripts.sup && isSingleFrac(inner) ? inner : `\\left(${inner}\\right)`;
    return { latex: wrapped + scriptOf(scripts.sub, scripts.sup), next: scripts.next };
  }

  if (input[cursor] === "|") {
    const group = readAbs(input, cursor);
    if (!group.found) return { latex: "\\mid", next: cursor + 1 };
    const scripts = readScripts(input, group.next);
    return { latex: `\\left|${renderLatex(group.inner)}\\right|${scriptOf(scripts.sub, scripts.sup)}`, next: scripts.next };
  }

  if (input[cursor] === "Σ") {
    const scripts = readScripts(input, cursor + 1);
    let summandCursor = scripts.next;
    const parts: string[] = [];
    let guard = 0;
    while (summandCursor < input.length && guard < 8) {
      while (input[summandCursor] === " ") summandCursor += 1;
      if (summandCursor >= input.length || opAt(input, summandCursor)) break;
      const part = readAtom(input, summandCursor);
      if (part.next === summandCursor) break;
      parts.push(part.latex);
      summandCursor = part.next;
      guard += 1;
    }
    const sum = `\\sum${scriptOf(scripts.sub, scripts.sup)}`;
    return { latex: parts.length ? `${sum} ${parts.join(" ")}` : sum, next: summandCursor };
  }

  let start = cursor;
  while (
    cursor < input.length &&
    (isBaseChar(input[cursor]) ||
      (input[cursor] === "." && /[0-9]/.test(input[cursor - 1] ?? "") && /[0-9]/.test(input[cursor + 1] ?? "")))
  ) {
    cursor += 1;
  }
  if (cursor === start) {
    const char = input[cursor];
    const symbol: Record<string, string> = {
      "…": "\\ldots",
      "∞": "\\infty",
      "|": "\\mid",
      "−": "-",
      "·": "\\cdot",
      "×": "\\times",
    };
    return { latex: GREEK[char] ?? symbol[char] ?? char, next: cursor + 1 };
  }

  const word = input.slice(start, cursor);
  const scripts = readScripts(input, cursor);
  let next = scripts.next;
  let call = "";
  if (input[next] === "(") {
    const group = readParen(input, next);
    call = group.inner;
    next = group.next;
  }
  const base = emitWord(word);
  const callLatex = call ? `\\left(${renderLatex(call)}\\right)` : "";
  return {
    latex: base + scriptOf(scripts.sub, scripts.sup) + callLatex,
    next,
    plain: !scripts.sub && !scripts.sup && !call && /^[A-Za-z]{3,}$/.test(word),
  };
}

function renderLatex(input: string): string {
  const pieces: Array<{ kind: "op" | "atom"; latex: string; plain?: boolean }> = [];
  let cursor = 0;
  while (cursor < input.length) {
    while (input[cursor] === " ") cursor += 1;
    if (cursor >= input.length) break;
    const op = opAt(input, cursor);
    if (op) {
      pieces.push({ kind: "op", latex: op });
      cursor += op.length;
      continue;
    }
    const atom = readAtom(input, cursor);
    if (atom.next <= cursor) break;
    pieces.push({ kind: "atom", latex: atom.latex, plain: atom.plain });
    cursor = atom.next;
  }

  const folded: typeof pieces = [];
  for (let index = 0; index < pieces.length; index++) {
    const piece = pieces[index];
    if (piece.kind === "op" && piece.latex === "/") {
      const numerator = folded[folded.length - 1];
      const denominator = pieces[index + 1];
      if (numerator?.kind === "atom" && denominator?.kind === "atom" && !(numerator.plain && denominator.plain)) {
        folded.pop();
        folded.push({
          kind: "atom",
          latex: `\\frac{${numerator.latex}}{${denominator.latex}}`,
        });
        index += 1;
        continue;
      }
    }
    folded.push(piece);
  }

  return tidy(
    folded
      .map((piece) => (piece.kind === "op" ? opLatex(piece.latex) : piece.latex))
      .join(" ")
      .replace(/\s+,/g, ",")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

export function exprToLatex(expr: string) {
  if (!looksLikeMath(expr)) return null;
  const latex = renderLatex(normalizeExpr(expr));
  return latex || null;
}

function isCjk(char: string) {
  return /[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]/.test(char);
}

function isMathWord(word: string, glued: boolean) {
  if (!word) return false;
  if (glued) return true;
  if (/^\d+(?:\.\d+)?$/.test(word)) return true;
  if (word.length === 1) return true;
  if (GLUE.has(word)) return true;
  if (/^[A-Z]{2,5}$/.test(word)) return true;
  return false;
}

const ANCHOR =
  /Σ|∑|√|²|³|₂|[θΘσαβγλμπ∂φω]|(?<![A-Za-z])(?:x|y|w|z|h|a)\d(?!\d)|[A-Za-z]_[A-Za-z0-9{]|\^(?:\{|\d)|(?:\d|\))\s*\/\s*(?:\d|\()|[A-Za-z0-9]\s*\/\s*\(|\|[^|\s][^|]*\|/g;

function worthMath(span: string) {
  const trimmed = span.trim();
  if (/^[()]*0\/1[()]*$/.test(trimmed) || /^[()]*24\/7[()]*$/.test(trimmed)) return false;
  if (/^[\d\s/]+$/.test(trimmed) && /\d \d/.test(trimmed)) return false;
  if (/[_^√²³₂/|]/.test(span)) return true;
  if ((/Σ|∑/.test(span) && span.trim().length > 1) || /[=≠≤≥≈]/.test(span)) return true;
  if (/[θΘσαβγλμπ∂φ]/.test(span) && /\(/.test(span)) return true;
  if (/(?:x|y|w|z|h|a)\d/.test(span)) return true;
  return false;
}

function readMathDollars(text: string, index: number) {
  if (text[index] !== "$") return null;
  const close = text.indexOf("$", index + 1);
  if (close <= index + 1) return null;
  const inner = text.slice(index + 1, close);
  if (!inner || inner.includes("\n")) return null;
  const startsWithDigit = /\d/.test(inner[0] ?? "");
  // "$2 = $6" is money. A real formula such as "$1/2$" is not followed by another digit.
  if (startsWithDigit && /\d/.test(text[close + 1] ?? "")) return null;
  if (startsWithDigit && !/[/^_Σ∑√≈≠≤≥()·×+\-=]/.test(inner) && !/[A-Za-zθΘσαβγλμπ∂φω]/.test(inner)) return null;
  if (/^\d+(?:\.\d+)?$/.test(inner.trim())) return null;
  return { close, inner };
}

function dollarRanges(text: string) {
  const ranges: Array<[number, number]> = [];
  for (let index = 0; index < text.length; index++) {
    const math = readMathDollars(text, index);
    if (!math) continue;
    ranges.push([index, math.close + 1]);
    index = math.close;
  }
  return ranges;
}

function expandSpan(text: string, from: number, to: number) {
  let start = from;
  let end = to;
  let depth = 0;
  const ident = /[A-Za-z0-9.'θΘσαβγλμπ∂φω√]/;

  while (end < text.length && end - start < 280) {
    const char = text[end];
    if (!char || isCjk(char) || char === "$" || char === "\n" || "。！？；、：".includes(char)) break;
    if (char === "," && depth === 0 && !(/\d/.test(text[end - 1] ?? "") && /\d/.test(text[end + 1] ?? ""))) break;
    if (char === "." && !(/[0-9]/.test(text[end - 1] ?? "") && /[0-9]/.test(text[end + 1] ?? ""))) break;
    if (char === ":" && text[end + 1] !== "=") break;
    if (char === ";") break;
    if (char === ")" && depth === 0) break;
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === " ") {
      const rest = text.slice(end + 1);
      if (!rest || isCjk(rest[0]) || rest[0] === "$") break;
      const word = rest.match(/^[A-Za-z]+/)?.[0];
      if (word) {
        const after = rest.slice(word.length);
        const call = after.startsWith("(");
        const glued = after.startsWith("_") || after.startsWith("^") || (call && (GLUE.has(word) || word.length === 1 || /^[A-Z]{2,5}$/.test(word)));
        if (!isMathWord(word, glued)) break;
      }
      end += 1;
      continue;
    }
    if (ident.test(char) || OPS.has(char) || "()[]{}_^|,/\\'".includes(char) || char === "…") {
      end += 1;
      continue;
    }
    break;
  }

  depth = 0;
  while (start > 0 && end - start < 280) {
    const char = text[start - 1];
    if (!char || isCjk(char) || char === "$" || char === "\n" || "。！？；、".includes(char)) break;
    if (char === "," && depth === 0 && !(/\d/.test(text[start - 2] ?? "") && /\d/.test(text[start] ?? ""))) break;
    if (char === "." && !(/[0-9]/.test(text[start - 2] ?? "") && /[0-9]/.test(text[start] ?? ""))) break;
    if (char === ":" && text[start] !== "=") break;
    if (char === ";") break;
    if (char === ")") depth += 1;
    if (char === "(") depth = Math.max(0, depth - 1);
    if (char === " ") {
      const before = text.slice(0, start - 1);
      const word = before.match(/[A-Za-z]+$/)?.[0];
      if (word) {
        const call = text[start] === "(";
        const glued = text[start] === "_" || text[start] === "^" || (call && (GLUE.has(word) || word.length === 1 || /^[A-Z]{2,5}$/.test(word)));
        if (!isMathWord(word, glued)) break;
        start -= word.length + 1;
        continue;
      }
      start -= 1;
      continue;
    }
    if (ident.test(char) || OPS.has(char) || "()[]{}_^|,/\\'".includes(char) || char === "…") {
      start -= 1;
      continue;
    }
    break;
  }

  while (start < end && text[start] === " ") start += 1;
  while (end > start && " ,".includes(text[end - 1] ?? "")) end -= 1;
  return { start, end };
}

export function promoteBareMath(text: string) {
  const masked = dollarRanges(text);
  const spans: Array<{ start: number; end: number }> = [];
  ANCHOR.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = ANCHOR.exec(text))) {
    if (masked.some(([from, to]) => match && match.index >= from && match.index < to)) continue;
    const span = expandSpan(text, match.index, match.index + match[0].length);
    if (worthMath(text.slice(span.start, span.end))) spans.push(span);
    if (span.end > ANCHOR.lastIndex) ANCHOR.lastIndex = span.end;
  }
  spans.sort((a, b) => a.start - b.start);
  const merged: Array<{ start: number; end: number }> = [];
  for (const span of spans) {
    const last = merged[merged.length - 1];
    if (last && span.start <= last.end) last.end = Math.max(last.end, span.end);
    else merged.push({ ...span });
  }
  let out = "";
  let cursor = 0;
  for (const span of merged) {
    out += text.slice(cursor, span.start);
    out += `$${text.slice(span.start, span.end)}$`;
    cursor = span.end;
  }
  return out + text.slice(cursor);
}

function splitMathDollars(text: string) {
  const parts: Array<{ math: boolean; expr: string }> = [];
  let buf = "";
  for (let index = 0; index < text.length; index++) {
    const math = readMathDollars(text, index);
    if (math) {
      if (buf) parts.push({ math: false, expr: buf });
      parts.push({ math: true, expr: math.inner });
      buf = "";
      index = math.close;
      continue;
    }
    buf += text[index];
  }
  if (buf) parts.push({ math: false, expr: buf });
  return parts;
}

export function FormulaMath({ expr, inline = false }: { expr: string; inline?: boolean }) {
  const latex = exprToLatex(expr);
  if (!latex) return <span>{expr}</span>;
  const display = !inline;
  const source = inline && /\\frac|\\sum|\\sqrt/.test(latex) ? `\\displaystyle ${latex}` : latex;
  try {
    const html = katex.renderToString(source, {
      throwOnError: true,
      displayMode: display,
      output: "html",
      strict: "ignore",
    });
    return (
      <span
        className={display ? "block" : "mx-[0.12em] inline-block align-middle"}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <span>{expr}</span>;
  }
}

export function MathText({ text, inline = true }: { text: string; inline?: boolean }): ReactNode {
  const parts = splitMathDollars(promoteBareMath(text));
  return (
    <>
      {parts.map((part, index) =>
        part.math ? <FormulaMath key={index} expr={part.expr} inline={inline} /> : <span key={index}>{part.expr}</span>,
      )}
    </>
  );
}
