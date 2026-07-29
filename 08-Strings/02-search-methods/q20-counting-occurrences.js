/* =============================================================
   08-Strings / 02-search-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you count how many times a substring appears in a string?

// ---- EXPLANATION ----
// The easy way to count: use the length of match(/pattern/g), or increment
// a counter in an indexOf loop.
// You need to decide the step size in the loop — the word's length, or just 1.
// The trap: overlapping cases, like "aa" inside "aaaa" — a step of 2 gives
// 2, a step of 1 gives 3.
// You need to decide based on your business logic whether overlaps should count.

// ---- CODE ----
const bannerText = "aaaa and one one one";

function countNonOverlapping(sourceText, searchTerm) {
  let occurrenceCount = 0;
  let scanIndex = sourceText.indexOf(searchTerm);
  while (scanIndex !== -1) {
    occurrenceCount++;
    scanIndex = sourceText.indexOf(searchTerm, scanIndex + searchTerm.length);
  }
  return occurrenceCount;
}

function countOverlapping(sourceText, searchTerm) {
  let occurrenceCount = 0;
  let scanIndex = sourceText.indexOf(searchTerm);
  while (scanIndex !== -1) {
    occurrenceCount++;
    scanIndex = sourceText.indexOf(searchTerm, scanIndex + 1);
  }
  return occurrenceCount;
}

console.log("text ->", bannerText);
console.log("one non-overlapping ->", countNonOverlapping(bannerText, "one"));
console.log("aa non-overlapping ->", countNonOverlapping(bannerText, "aa"));
console.log("aa overlapping ->", countOverlapping(bannerText, "aa"));
console.log("one via match g ->", bannerText.match(/one/g).length);

// ---- OUTPUT ----
// text -> aaaa and one one one
// one non-overlapping -> 3
// aa non-overlapping -> 2
// aa overlapping -> 3
// one via match g -> 3

// ---- ANSWER ----
// Count with an indexOf loop or match(/x/g).length; the step size decides whether overlaps count.
