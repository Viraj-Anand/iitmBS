/** A small scientific calculator engine. It reads the expression itself, so nothing is ever run as code. */

export type CalcOptions = { degrees: boolean; ans?: number };

const FUNCTIONS: Record<string, (x: number, deg: boolean) => number> = {
  sin: (x, d) => Math.sin(d ? (x * Math.PI) / 180 : x),
  cos: (x, d) => Math.cos(d ? (x * Math.PI) / 180 : x),
  tan: (x, d) => Math.tan(d ? (x * Math.PI) / 180 : x),
  asin: (x, d) => (d ? (Math.asin(x) * 180) / Math.PI : Math.asin(x)),
  acos: (x, d) => (d ? (Math.acos(x) * 180) / Math.PI : Math.acos(x)),
  atan: (x, d) => (d ? (Math.atan(x) * 180) / Math.PI : Math.atan(x)),
  sinh: (x) => Math.sinh(x), cosh: (x) => Math.cosh(x), tanh: (x) => Math.tanh(x),
  log: (x) => Math.log10(x), ln: (x) => Math.log(x), exp: (x) => Math.exp(x),
  sqrt: (x) => Math.sqrt(x), cbrt: (x) => Math.cbrt(x), abs: (x) => Math.abs(x),
};

function factorial(n: number) {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error("Factorial needs a whole number from 0 to 170");
  let out = 1;
  for (let i = 2; i <= n; i++) out *= i;
  return out;
}

type Token = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokens(text: string): Token[] {
  const src = text.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/²/g, "^2").replace(/\s+/g, "").toLowerCase();
  const out: Token[] = [];
  for (let i = 0; i < src.length;) {
    const rest = src.slice(i), num = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(rest);
    if (num) { out.push({ t: "num", v: Number(num[0]) }); i += num[0].length; continue; }
    const id = /^[a-z]+/.exec(rest);
    if (id) { out.push({ t: "id", v: id[0] }); i += id[0].length; continue; }
    if ("+-*/^()!%".includes(src[i])) { out.push({ t: "op", v: src[i] }); i++; continue; }
    throw new Error(`Unexpected ${src[i]}`);
  }
  return out;
}

export function evaluate(text: string, { degrees, ans = 0 }: CalcOptions): number {
  const list = tokens(text);
  let at = 0;
  const peek = () => list[at];
  const isOp = (v: string) => peek()?.t === "op" && peek().v === v;
  const startsFactor = () => { const k = peek(); return !!k && (k.t === "num" || k.t === "id" || (k.t === "op" && k.v === "(")); };

  const expr = (): number => {
    let value = term();
    while (isOp("+") || isOp("-")) { const plus = peek().v === "+"; at++; const right = term(); value = plus ? value + right : value - right; }
    return value;
  };
  const term = (): number => {
    let value = unary();
    for (;;) {
      if (isOp("*") || isOp("/")) { const times = peek().v === "*"; at++; const right = unary(); value = times ? value * right : value / right; }
      else if (startsFactor()) value *= unary(); // 2(3), 2sin(30), 3pi
      else return value;
    }
  };
  const unary = (): number => {
    if (isOp("-")) { at++; return -unary(); }
    if (isOp("+")) { at++; return unary(); }
    return power();
  };
  const power = (): number => {
    const base = postfix();
    if (isOp("^")) { at++; return Math.pow(base, unary()); }
    return base;
  };
  const postfix = (): number => {
    let value = primary();
    while (isOp("!") || isOp("%")) { value = peek().v === "!" ? factorial(value) : value / 100; at++; }
    return value;
  };
  const primary = (): number => {
    const k = list[at++];
    if (!k) throw new Error("Unfinished expression");
    if (k.t === "num") return k.v;
    if (k.t === "op" && k.v === "(") { const value = expr(); if (!isOp(")")) throw new Error("Missing )"); at++; return value; }
    if (k.t === "id") {
      if (k.v === "pi") return Math.PI;
      if (k.v === "e") return Math.E;
      if (k.v === "ans") return ans;
      const fn = FUNCTIONS[k.v];
      if (!fn) throw new Error(`Unknown ${k.v}`);
      if (!isOp("(")) throw new Error(`${k.v} needs ( )`);
      at++;
      const value = expr();
      if (!isOp(")")) throw new Error("Missing )");
      at++;
      const result = fn(value, degrees);
      // Snap what is only rounding noise (sin 180 is 0, not 1.2e-16).
      return Math.abs(result) < 1e-12 ? 0 : result;
    }
    throw new Error(`Unexpected ${k.v}`);
  };

  const value = expr();
  if (at < list.length) throw new Error("Check the expression");
  if (!Number.isFinite(value)) throw new Error("Not a number");
  return value;
}

/** Twelve significant digits, and exponent form for the very large and very small. */
export function show(value: number): string {
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e12 || abs < 1e-6) return value.toExponential(8).replace(/\.?0+e/, "e").replace("e+", "e");
  return String(Number(value.toPrecision(12)));
}
