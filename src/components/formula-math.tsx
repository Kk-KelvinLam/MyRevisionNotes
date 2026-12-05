import type { ReactNode } from "react";

const GREEK = "θασμπλ∂Σαβγμνπρτωφ";

type Piece =
  | { kind: "op"; text: string }
  | { kind: "atom"; node: ReactNode; plain?: string };

function normalizeExpr(raw: string) {
  return raw
    .replace(/log2/g, "log_2")
    .replace(/²/g, "^2")
    .replace(/\^\(([^)]+)\)/g, "^{($1)}")
    .replace(/Σ_([A-Za-z])(?!\{)/g, "Σ_{$1}")
    .replace(/([θΘαβμσλ∂wxyha])(\d)/g, "$1_$2");
}

function opAt(input: string, index: number) {
  if (input.startsWith(":=", index)) return ":=";
  const char = input[index];
  if (char && "+−-·=→/".includes(char)) return char;
  return null;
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
      return { inner: input.slice(index + 1, cursor), next: cursor + 1 };
    }
  }
  return { inner: input.slice(index + 1), next: input.length };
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
  return /[A-Za-z0-9']/.test(char) || GREEK.includes(char);
}

function Frac({ num, den }: { num: ReactNode; den: ReactNode }) {
  return (
    <span className="mx-1 inline-flex flex-col items-center align-middle leading-none">
      <span className="border-b border-current px-1.5 pb-[0.3em]">{num}</span>
      <span className="px-1.5 pt-[0.3em]">{den}</span>
    </span>
  );
}

function Radical({ children }: { children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex items-stretch align-middle">
      <span className="self-stretch pr-px text-[1.15em] leading-none">√</span>
      <span className="inline-flex items-center border-t-2 border-current px-0.5 pt-0.5">{children}</span>
    </span>
  );
}

function SideScripts({ base, sub, sup }: { base: ReactNode; sub?: ReactNode; sup?: ReactNode }) {
  if (!sub && !sup) return <>{base}</>;
  return (
    <span className={`inline-flex ${sup ? "items-center" : "items-end"}`}>
      <span>{base}</span>
      <span className="mx-px inline-flex flex-col items-start text-[0.62em] leading-none">
        {sup ? <span className="mb-1">{sup}</span> : null}
        {sub ? <span className={sup ? "" : "relative top-[0.4em]"}>{sub}</span> : null}
      </span>
    </span>
  );
}

function BigOp({ sub, sup, summand }: { sub?: ReactNode; sup?: ReactNode; summand?: ReactNode }) {
  return (
    <span className="inline-flex items-center align-middle">
      <span className="mx-0.5 inline-flex flex-col items-center leading-none">
        {sup ? <span className="px-0.5 text-[0.58em]">{sup}</span> : null}
        <span className="my-0.5 text-[1.2em]">Σ</span>
        {sub ? <span className="px-0.5 text-[0.58em]">{sub}</span> : null}
      </span>
      {summand ? <span className="ml-0.5">{summand}</span> : null}
    </span>
  );
}

function readAtom(input: string, index: number, key: string): { node: ReactNode; next: number; plain?: string } {
  let cursor = index;
  while (input[cursor] === " ") cursor += 1;
  if (cursor >= input.length) return { node: null, next: cursor };

  if (input.startsWith("sqrt{", cursor)) {
    const body = readBrace(input, cursor + 4);
    return { node: <Radical key={key}>{renderPieces(body.inner, `${key}s`)}</Radical>, next: body.next };
  }

  if (input[cursor] === "(") {
    const group = readParen(input, cursor);
    const scripts = readScripts(input, group.next);
    return {
      node: (
        <SideScripts
          key={key}
          base={<span>({renderPieces(group.inner, `${key}g`)})</span>}
          sub={scripts.sub ? renderPieces(scripts.sub, `${key}b`) : undefined}
          sup={scripts.sup ? renderPieces(scripts.sup, `${key}p`) : undefined}
        />
      ),
      next: scripts.next,
    };
  }

  if (input[cursor] === "|") {
    const group = readAbs(input, cursor);
    return {
      node: <span key={key}>|{renderPieces(group.inner, `${key}a`)}|</span>,
      next: group.next,
    };
  }

  if (input[cursor] === "Σ" || input[cursor] === "∑") {
    const scripts = readScripts(input, cursor + 1);
    let summandCursor = scripts.next;
    const summand: ReactNode[] = [];
    let guard = 0;
    while (summandCursor < input.length && guard < 8) {
      while (input[summandCursor] === " ") summandCursor += 1;
      if (summandCursor >= input.length || opAt(input, summandCursor)) break;
      const part = readAtom(input, summandCursor, `${key}u${guard}`);
      if (part.next === summandCursor) break;
      summand.push(part.node);
      summandCursor = part.next;
      guard += 1;
    }
    return {
      node: (
        <BigOp
          key={key}
          sub={scripts.sub ? renderPieces(scripts.sub, `${key}b`) : undefined}
          sup={scripts.sup ? renderPieces(scripts.sup, `${key}p`) : undefined}
          summand={summand.length ? summand : undefined}
        />
      ),
      next: summandCursor,
    };
  }

  let start = cursor;
  while (cursor < input.length && (isBaseChar(input[cursor]) || (input[cursor] === "." && /[0-9]/.test(input[cursor - 1] ?? "") && /[0-9]/.test(input[cursor + 1] ?? "")))) cursor += 1;
  if (cursor === start) {
    return { node: input[cursor], next: cursor + 1 };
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
  const base = (
    <span>
      {word}
      {call ? <span>({renderPieces(call, `${key}c`)})</span> : null}
    </span>
  );
  return {
    node: (
      <SideScripts
        key={key}
        base={base}
        sub={scripts.sub ? renderPieces(scripts.sub, `${key}b`) : undefined}
        sup={scripts.sup ? renderPieces(scripts.sup, `${key}p`) : undefined}
      />
    ),
    next,
    plain: !scripts.sub && !scripts.sup && !call && /^[A-Za-z]{3,}$/.test(word) ? word : undefined,
  };
}

function renderPieces(input: string, key: string): ReactNode {
  const pieces: Piece[] = [];
  let cursor = 0;
  let count = 0;
  while (cursor < input.length) {
    while (input[cursor] === " ") cursor += 1;
    if (cursor >= input.length) break;
    const op = opAt(input, cursor);
    if (op) {
      pieces.push({ kind: "op", text: op });
      cursor += op.length;
      continue;
    }
    const atom = readAtom(input, cursor, `${key}${count}`);
    if (atom.next <= cursor) break;
    pieces.push({ kind: "atom", node: atom.node, plain: atom.plain });
    cursor = atom.next;
    count += 1;
  }

  const folded: Piece[] = [];
  for (let index = 0; index < pieces.length; index++) {
    const piece = pieces[index];
    if (piece.kind === "op" && piece.text === "/") {
      const numerator: Piece[] = [];
      while (folded.length && folded[folded.length - 1].kind === "atom") {
        numerator.unshift(folded.pop() as Piece);
      }
      const denominator = pieces[index + 1];
      const numPlain = numerator.length === 1 && numerator[0].kind === "atom" ? numerator[0].plain : undefined;
      const denPlain = denominator?.kind === "atom" ? denominator.plain : undefined;
      if (numerator.length && denominator?.kind === "atom" && !(numPlain && denPlain)) {
        folded.push({
          kind: "atom",
          node: (
            <Frac
              key={`${key}f${index}`}
              num={numerator.map((item) => (item.kind === "atom" ? item.node : item.text))}
              den={denominator.node}
            />
          ),
        });
        index += 1;
        continue;
      }
    }
    folded.push(piece);
  }

  return folded.map((piece, index) =>
    piece.kind === "op" ? (
      <span key={`${key}o${index}`} className="px-1">
        {piece.text}
      </span>
    ) : (
      <span key={`${key}a${index}`}>{piece.node}</span>
    ),
  );
}

export function FormulaMath({ expr, inline = false }: { expr: string; inline?: boolean }) {
  const source = normalizeExpr(expr);
  return (
    <span className={inline ? "inline-flex flex-wrap items-center align-middle text-[1.15rem] leading-none" : "inline-flex flex-wrap items-center font-display text-[1.7rem] leading-none"}>
      {renderPieces(source, "f")}
    </span>
  );
}

export function MathText({ text, inline = true }: { text: string; inline?: boolean }) {
  const parts = text.split("$");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <FormulaMath key={index} expr={part} inline={inline} /> : <span key={index}>{part}</span>,
      )}
    </>
  );
}
