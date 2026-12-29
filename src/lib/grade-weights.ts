import type { GradeCourse, GradingFile } from "./types";

export type WeightRow = { label: string; weight: number; hint?: string };
export type CourseGrading = {
  common: WeightRow[];
  /** Several ways to count the rest: the higher total is used. Empty if there is only one way. */
  ways: WeightRow[][];
  bonus: string[];
  rules: string[];
  bands: { min: number; grade: string }[];
  term: string;
  url: string;
  /** The rules are from an older term, because the current document does not list the course. */
  older: boolean;
};

/** One way to add up the score: weight per input, or per pair such as "better:Qz1,Qz2". */
type Way = Map<string, number>;

/** Formulas that are not a plain weighted sum, written out by hand from the same document. */
const BY_HAND: Record<string, WeightRow[]> = {
  CS2003P: [{ label: "Level 1 viva", weight: 40 }, { label: "Level 2 viva", weight: 60 }],
  CS2006P: [{ label: "Level 1 viva", weight: 40 }, { label: "Level 2 viva", weight: 60 }],
  DA5013: [{ label: "Weekly assignments", weight: 5, hint: "Average of your best 10 of the 11 weekly assignments" }, { label: "Quiz 1", weight: 15 }, { label: "Quiz 2", weight: 15 }, { label: "Quiz 3", weight: 15 }, { label: "NPPE 1, 2 and 3, averaged", weight: 25 }, { label: "Viva", weight: 25 }],
  MS2002: [{ label: "Better quiz", weight: 28 }, { label: "Lower quiz", weight: 12 }, { label: "Best 2 of 3 assignments", weight: 20 }, { label: "End term exam", weight: 40, hint: "Marked out of 45, capped at 40" }],
  MS4001: [{ label: "Quiz 1", weight: 7.5 }, { label: "Quiz 2", weight: 7.5 }, { label: "Online game", weight: 5 }, { label: "Best 2 of 3 assignments", weight: 40 }, { label: "End term exam", weight: 30 }, { label: "Project presentation", weight: 10 }],
};

/** Reads formulas made of +, *, /, brackets, max and min. Every max of sums gives one way per part. */
export function formulaWays(formula: string): Way[] {
  const tokens = formula.match(/[A-Za-z]\w*|\d+(?:\.\d+)?|[-+*/(),]/g) || [];
  let at = 0;
  const take = (want?: string) => {
    if (want && tokens[at] !== want) throw new Error(`Grading formula: expected ${want} in ${formula}`);
    return tokens[at++];
  };
  const add = (a: Way, b: Way) => { const sum = new Map(a); b.forEach((w, key) => sum.set(key, (sum.get(key) || 0) + w)); return sum; };
  const single = (ways: Way[]) => (ways.length === 1 && ways[0].size === 1 && [...ways[0].values()][0] === 1 ? [...ways[0].keys()][0] : "");
  const constant = (ways: Way[]) => (ways.length === 1 && ways[0].size === 1 ? ways[0].get("1") : undefined);

  function factor(): Way[] {
    const token = take();
    if (token === "(") { const inner = sum(); take(")"); return inner; }
    if (/^\d/.test(token)) return [new Map([["1", Number(token)]])];
    if (token !== "max" && token !== "min") return [new Map([[token, 1]])];
    take("("); const a = sum(); take(","); const b = sum(); take(")");
    if (token === "min" && constant(a) === 100) return b;
    if (single(a) && single(b)) return [new Map([[`${token === "max" ? "better" : "lower"}:${single(a)},${single(b)}`, 1]])];
    if (token === "min") throw new Error(`Grading formula: min of sums in ${formula}`);
    return [...a, ...b];
  }
  function product(): Way[] {
    let left = factor();
    while (tokens[at] === "*" || tokens[at] === "/") {
      const divide = take() === "/", right = factor();
      const k = constant(right), swap = constant(left);
      if (k === undefined && (divide || swap === undefined)) throw new Error(`Grading formula: product in ${formula}`);
      const scale = k === undefined ? (swap as number) : divide ? 1 / k : k;
      left = (k === undefined ? right : left).map((way) => new Map([...way].map(([key, w]) => [key, w * scale])));
    }
    return left;
  }
  function sum(): Way[] {
    let left = product();
    while (tokens[at] === "+") { take(); const right = product(); left = left.flatMap((a) => right.map((b) => add(a, b))); }
    return left;
  }
  const ways = sum();
  if (at !== tokens.length) throw new Error(`Grading formula: ${formula}`);
  return ways;
}

export function courseGrading(course: GradeCourse, file: GradingFile): CourseGrading {
  const inputs = new Map(course.inputs.map((input) => [input.id, input]));
  const name = (id: string) => (inputs.get(id)?.label || id).replace(/ \([^)]*\)$/, "");
  const label = (key: string) => {
    const pair = /^(better|lower):(\w+),(\w+)$/.exec(key);
    return pair ? `${pair[1] === "better" ? "Better" : "Lower"} of ${name(pair[2])} and ${name(pair[3])}` : name(key);
  };
  const row = ([key, weight]: [string, number]): WeightRow => {
    const input = inputs.get(key);
    const hint = input?.hint && !/^(0 if|out of)/i.test(input.hint) ? input.hint : undefined;
    return { label: label(key), weight: Math.round(weight * (input?.max ?? 100) * 100) / 100, hint };
  };
  let common: WeightRow[], ways: WeightRow[][] = [];
  if (BY_HAND[course.code]) common = BY_HAND[course.code];
  else {
    const all = formulaWays(course.formula).map((way) => [...way].filter(([key]) => !inputs.get(key)?.bonus));
    const shared = all[0].filter(([key, w]) => all.every((way) => way.some(([k, v]) => k === key && v === w)));
    common = shared.map(row);
    if (all.length > 1) ways = all.map((way) => way.filter(([key]) => !shared.some(([k]) => k === key)).map(row));
  }
  const bonus = course.inputs.filter((input) => input.bonus).map((input) => [name(input.id).replace(/^bonus\s*|\s*bonus$/i, ""), `up to ${input.max ?? 5}`].filter(Boolean).join(", "));
  if (course.bonusFormula) bonus.push(...[...formulaWays(course.bonusFormula)[0]].map(([key, w]) => `${Math.round(w * 100)}% of the ${label(key).toLowerCase().replace(/oppe/g, "OPPE")}`));
  const { elig } = course;
  const rules = [
    ...(elig ? [`Eligibility: an average of ${file.pass_mark} or more in ${elig.best < elig.of ? `your best ${elig.best} of the ${elig.label}` : `the ${elig.label}`}.`] : []),
    ...(course.gates || []).map((gate) => `Needed: ${gate.label.replace(/^One /, "one ")}.`),
    // The panel names the term and the source itself.
    ...(course.notes || []).filter((note) => !/^Not in the .* grading document\./.test(note)),
  ];
  return {
    common, ways, bonus, rules, bands: file.bands.map(({ min, grade }) => ({ min, grade })),
    term: course.doc?.term || file.term, url: course.doc?.url || file.source.url, older: Boolean(course.doc),
  };
}
