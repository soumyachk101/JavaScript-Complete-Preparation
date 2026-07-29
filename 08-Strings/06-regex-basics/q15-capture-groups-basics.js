/* =============================================================
   08-Strings / 06-regex-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// How do parentheses create capture groups, and how do you read match[1] and match[2]?

// ---- EXPLANATION ----
// Parentheses do two jobs: they group a piece of the pattern, and they CAPTURE
// whatever that piece matched.
// The result array holds the full match at index 0, then group 1, group 2 and
// so on in the order their opening parentheses appear.
// Because the array is ordered, you can destructure it directly.
// Trap: use (?:...) when you only want grouping without capturing, otherwise
// the group numbers shift and your indexes break.

// ---- CODE ----
const dateText = "Invoice dated 2024-03-17 is due.";
const datePattern = /(\d{4})-(\d{2})-(\d{2})/;

const dateMatch = dateText.match(datePattern);
console.log("full match ->", dateMatch[0]);
console.log("group 1    ->", dateMatch[1]);
console.log("group 2    ->", dateMatch[2]);
console.log("group 3    ->", dateMatch[3]);
console.log("index      ->", dateMatch.index);
console.log("array size ->", dateMatch.length);

const [wholeDate, yearPart, monthPart, dayPart] = dateMatch;
console.log("destructured ->", dayPart + "/" + monthPart + "/" + yearPart, "from", wholeDate);

const nonCapturingMatch = dateText.match(/(?:\d{4})-(\d{2})/);
console.log("non-capturing size ->", nonCapturingMatch.length, "| group 1 ->", nonCapturingMatch[1]);

console.log("no match returns ->", dateText.match(/(\d{4})\/(\d{2})/));

// ---- OUTPUT ----
// full match -> 2024-03-17
// group 1    -> 2024
// group 2    -> 03
// group 3    -> 17
// index      -> 14
// array size -> 4
// destructured -> 17/03/2024 from 2024-03-17
// non-capturing size -> 2 | group 1 -> 03
// no match returns -> null

// ---- ANSWER ----
// Parentheses capture sub-parts into match[1], match[2], ... while match[0] stays the full match.
