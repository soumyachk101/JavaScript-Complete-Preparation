/* =============================================================
   08-Strings / 06-regex-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does /<.*>/ swallow a whole HTML line while /<.*?>/ grabs only one tag?

// ---- EXPLANATION ----
// Quantifiers are GREEDY by default: .* takes as much as it possibly can and
// then backs off only enough to let the rest of the pattern match.
// Adding ? after a quantifier makes it LAZY: it takes as little as possible
// and grows only when forced.
// So on "<b>hi</b>" the greedy version runs from the first "<" all the way to
// the LAST ">", while the lazy version stops at the first ">".
// Trap: lazy is not always "more correct" — a negated class like [^>]* is
// usually faster and clearer than .*? for this job.

// ---- CODE ----
const markupText = "<b>bold</b> and <i>italic</i>";

const greedyTagMatch = markupText.match(/<.*>/);
const lazyTagMatch = markupText.match(/<.*?>/);

console.log("greedy first match ->", greedyTagMatch[0]);
console.log("greedy length      ->", greedyTagMatch[0].length);
console.log("lazy first match   ->", lazyTagMatch[0]);
console.log("lazy length        ->", lazyTagMatch[0].length);

console.log("greedy all ->", JSON.stringify(markupText.match(/<.*>/g)));
console.log("lazy all   ->", JSON.stringify(markupText.match(/<.*?>/g)));
console.log("negated class all ->", JSON.stringify(markupText.match(/<[^>]*>/g)));

console.log("strip tags ->", markupText.replace(/<[^>]*>/g, ""));

// ---- OUTPUT ----
// greedy first match -> <b>bold</b> and <i>italic</i>
// greedy length      -> 29
// lazy first match   -> <b>
// lazy length        -> 3
// greedy all -> ["<b>bold</b> and <i>italic</i>"]
// lazy all   -> ["<b>","</b>","<i>","</i>"]
// negated class all -> ["<b>","</b>","<i>","</i>"]
// strip tags -> bold and italic

// ---- ANSWER ----
// .* is greedy and reaches the last possible ">", while .*? is lazy and stops at the first one.
