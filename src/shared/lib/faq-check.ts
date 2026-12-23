import type { FaqItem } from "@/types";

/** Filler words that do not change what a question asks. */
const STOP_WORDS = new Set(
  "a an and are at be both can could do does for from get have i if in is it its me my of on or should the this to we what when where which who why will with you your".split(
    " ",
  ),
);

/** Two questions on one page that share at least this share of their keywords ask the same thing. */
const SAME_PAGE_OVERLAP = 0.5;

/** "Do you repair both top-load and front-load washers?" → ["repair", "top", "load", "front", "load", "washers"]. */
const keywords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9$]+/)
    .filter((word) => word && !STOP_WORDS.has(word));

/** Same words in any order: "front-load and top-load" and "top-load and front-load" match. */
const fingerprint = (text: string) => keywords(text).sort().join(" ");

/** Share of keywords two questions have in common (Jaccard index). */
function overlap(a: string, b: string) {
  const left = new Set(keywords(a));
  const right = new Set(keywords(b));
  const shared = [...left].filter((word) => right.has(word)).length;
  return shared / (left.size + right.size - shared || 1);
}

/**
 * Duplicate FAQ content across the site (spec 024): the same question, or the same answer, on two pages or twice on
 * one page, and two questions on one page that mostly share their keywords. Returns one line per problem.
 */
export function findFaqDuplicates(pages: Readonly<Record<string, readonly FaqItem[]>>): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();

  const claim = (kind: "question" | "answer", text: string, path: string) => {
    const key = `${kind}:${fingerprint(text)}`;
    const first = seen.get(key);
    if (first) problems.push(`Same ${kind} on ${first} and ${path}: "${text.slice(0, 90)}"`);
    else seen.set(key, path);
  };

  for (const [path, items] of Object.entries(pages)) {
    items.forEach(({ question, answer }, i) => {
      claim("question", question, path);
      claim("answer", answer, path);
      for (const other of items.slice(i + 1)) {
        if (overlap(question, other.question) >= SAME_PAGE_OVERLAP) {
          problems.push(`Near-duplicate questions on ${path}: "${question}" / "${other.question}"`);
        }
      }
    });
  }
  return problems;
}
