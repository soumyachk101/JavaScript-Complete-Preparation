/* =============================================================
   08-Strings / 02-search-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you count how many times a substring appears in a string?

// ---- BEKKHA (Bangla) ----
// Counting-er sohoj way: match(/pattern/g)-er length, ba indexOf loop-e counter bara.
// Loop-e step koto dibe seta thik korte hoy -- word length na ki 1.
// Trap: overlapping case, jemon "aaaa"-e "aa" -- step 2 dile 2, step 1 dile 3.
// Business logic onujayi thik korte hobe overlap ganbe ki ganbe na.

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

// ---- UTTOR (short answer) ----
// indexOf loop ba match(/x/g).length diye gono; step size overlap gonbe ki na thik kore.
