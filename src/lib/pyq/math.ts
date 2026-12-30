/**
 * Solutions are stored as typed text: x^2, w_i^T, sqrt(n), <=, lambda * h. This turns that
 * notation into superscripts, subscripts and symbols when a solution is shown.
 *
 * The text around it stays as it is, so the rules only fire on shapes that can not be
 * ordinary words. Where ^ and _ also belong to code, less of it is converted.
 */

/** Regular expressions and C-like code: nothing is converted. */
const CODE = new Set(["CS2005", "CS3005", "SE2001"]);
/** Mostly code: only powers of numbers, such as 2^10. */
const NUMBERS = new Set(["CS1002", "CS2003", "CS2006", "CS4010", "SE2002"]);
/** Maths next to code or SQL: * stays as typed. */
const KEEP_STAR = new Set(["CS1001", "CS2001", "CS2008", "CS3002", "DA2001", "DA5004", "DA5013"]);

const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", eta: "η", theta: "θ", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ",
  pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
};
const NAMES = Object.keys(GREEK).join("|");
const LETTER = `(?:${NAMES}|[A-Za-zα-ωΑ-Ω])`;
/** What can stand after an underscore. Longer words are names such as max_depth, not subscripts. */
const SUB = `(?:\\d{1,3}|(?:${NAMES}|max|min|new|old|out|in|total|true|pred|avg|opt)(?:,?\\d)?|[A-Za-z](?:\\d|[ijkmnxyzt])?|[α-ω])`;
const OPEN = "\uE000", CLOSE = "\uE001"; // keep the tags made here apart from the text

const tag = (name: string, inner: string) => `${OPEN}${name}${CLOSE}${inner}${OPEN}/${name}${CLOSE}`;

/** The end of the bracket that opens at `from`, or -1. */
function closing(text: string, from: number) {
  const open = text[from], close = open === "(" ? ")" : open === "{" ? "}" : "]";
  let depth = 0;
  for (let i = from; i < text.length; i++) {
    if (text[i] === open) depth++;
    else if (text[i] === close && --depth === 0) return i;
  }
  return -1;
}

function symbols(text: string, stars: boolean) {
  const done = text
    // a Greek name next to an operator, a bracket or another symbol; "beta testing" stays a word
    .replace(new RegExp(`(?<![\\w-])(${NAMES})(?=\\s?(?:[=*/+^_)|,≤≥≈]|&[lg]t;)|\\()`, "g"), (_, name) => GREEK[name])
    .replace(new RegExp(`(?<=(?:[=*/+(|,^≤≥≈∈√·−]|&[lg]t;)\\s?|\\d\\s?)(${NAMES})(?![\\w-])`, "g"), (_, name) => GREEK[name])
    .replace(/(?<=\s)&lt;=(?=\s)/g, "≤").replace(/(?<=\s)&gt;=(?=\s)/g, "≥").replace(/(?<=\s)!=(?=\s)/g, "≠")
    .replace(/(?<=[\d)]) x (?=[\d(])/g, " × ");
  return !stars ? done : done
    .replace(/(?<=[\w)\]}α-ωΑ-Ω\u0302]) \* (?=[\w(√α-ωΑ-Ω])/g, " · ")
    .replace(/(?<=[\d)])\*(?=[\d(])/g, "·");
}

/** Subscripts and superscripts, read left to right so that x_i^(t+1) keeps its order. */
function scripts(text: string): string {
  const base = new RegExp(`(?<![A-Za-z0-9_])(${LETTER}|log)(\u0302?)_(?:\\{([^{}]{1,20})\\}|(${SUB})(?![A-Za-z0-9_]))`, "g");
  const withSubs = text.replace(base, (_, letter, hat, braced, plain) => `${GREEK[letter] ?? letter}${hat}${tag("sub", GREEK[braced ?? plain] ?? (braced ? scripts(braced) : plain))}`);
  let out = "";
  for (let i = 0; i < withSubs.length; i++) {
    const before = withSubs[i - 1] ?? "";
    if (withSubs[i] !== "^" || !/[A-Za-z0-9)\]}|!*α-ωΑ-Ω\u0302\uE001]/.test(before)) { out += withSubs[i]; continue; }
    const next = withSubs[i + 1] ?? "";
    if (next === "(" || next === "{") {
      const end = closing(withSubs, i + 1);
      if (end > 0) {
        const inner = withSubs.slice(i + 2, end);
        // G^(n) and w^(1) are labels, so those keep their brackets; e^(-x) and 2^(n-1) do not need them.
        const power = next === "{" || /^[-−+]/.test(inner) || /(?:^|[^A-Za-z])e$|\d$|[α-ω]$/.test(withSubs.slice(0, i)) && /[-−+*/·×]/.test(inner);
        out += tag("sup", scripts(power ? inner : `(${inner})`));
        i = end;
        continue;
      }
    }
    const rest = withSubs.slice(i + 1);
    // 2^2n is 2 to the 2n, but x^2y is x squared times y
    const simple = (/\d/.test(before) && /^\d+[a-z](?![A-Za-z0-9])/.exec(rest))
      || /^(?:[-−+]?\d+(?:\.\d+)?|T(?=[A-Z])|[-−+]?[A-Za-zα-ω]\d?(?![A-Za-z0-9])|\*)/.exec(rest);
    if (simple) { out += tag("sup", simple[0]); i += simple[0].length; continue; }
    out += "^";
  }
  return out;
}

function roots(text: string): string {
  const at = /(?<![A-Za-z0-9_.])sqrt\(/.exec(text);
  if (!at) return text;
  const open = at.index + at[0].length - 1, end = closing(text, open);
  if (end < 0) return text;
  return `${text.slice(0, at.index)}√${tag("u", roots(text.slice(open + 1, end)))}${roots(text.slice(end + 1))}`;
}

const cache = new Map<string, string>();

/** `html` is one solution step: text inside plain tags such as <p>. */
export function mathHtml(html: string | undefined, code: string): string {
  if (!html) return "";
  const course = code.toUpperCase();
  if (CODE.has(course)) return html;
  if (NUMBERS.has(course)) return html.replace(/(?<![\w.])(\d+)\^\(?(-?\d+)\)?(?![\w.]*\w)/g, "$1<sup>$2</sup>");
  if (!/[\^_*]|sqrt\(|[lg]t;=| x \d|!=/.test(html) && !new RegExp(`\\b(?:${NAMES})\\b`).test(html)) return html;
  const id = `${KEEP_STAR.has(course)}${html}`;
  const known = cache.get(id);
  if (known !== undefined) return known;
  const done = html.replace(/[^<>]+(?=<|$)/g, (text) => {
    // y_hat, and yhat or phat; "that" and "what" are words
    const hats = text.replace(/(?<![A-Za-z0-9_])(?:([A-Za-z])_|([yp]))hat(?![a-z])/g, (_, a, b) => `${a ?? b}\u0302`);
    return scripts(roots(symbols(hats, !KEEP_STAR.has(course))))
      .replace(new RegExp(`${OPEN}u${CLOSE}`, "g"), '<span class="math-root">').replace(new RegExp(`${OPEN}/u${CLOSE}`, "g"), "</span>")
      .replaceAll(OPEN, "<").replaceAll(CLOSE, ">");
  });
  if (cache.size > 400) cache.clear();
  cache.set(id, done);
  return done;
}
