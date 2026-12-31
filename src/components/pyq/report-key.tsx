"use client";

import { useEffect, useState } from "react";
import { loadPaper, sourcePaperId } from "@/lib/pyq/collect";
import { applyKeyFixes, keyText } from "@/lib/pyq/key-fixes";
import type { PyqQuestion } from "@/lib/pyq/types";

const FROM: Record<string, string> = { official: "official", generated: "from AI", reviewed: "set by a moderator" };

/** For moderators: the key students see now, and the official one, beside a report about a PYQ question. */
export function ReportKey({ desc = "" }: { desc?: string }) {
  const id = /Question ([a-z0-9-]+-q\d+)\./i.exec(desc)?.[1] || "";
  const [question, setQuestion] = useState<PyqQuestion | null>(null);
  useEffect(() => {
    if (!id) return;
    let stop = false;
    void loadPaper(sourcePaperId(id)).then((paper) => (paper ? applyKeyFixes(paper) : null)).then((paper) => {
      if (!stop) setQuestion(paper?.questions.find((item) => item.questionId === id) || null);
    });
    return () => { stop = true; };
  }, [id]);
  if (!question) return null;
  const source = question.answer?.source || "";
  const official = source === "official" ? "" : question.officialAnswer ? keyText(question.officialAnswer) : source === "generated" ? "none" : "";
  return (
    <p className="mt-1">
      Key on the site: <strong>{keyText(question.answer) || "none"}</strong>{FROM[source] && ` (${FROM[source]})`}
      {official && <> · Official key: <strong>{official}</strong></>}
    </p>
  );
}
