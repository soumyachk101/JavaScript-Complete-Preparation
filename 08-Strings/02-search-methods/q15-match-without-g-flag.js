/* =============================================================
   08-Strings / 02-search-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// What does match() return when the regex has no g flag?

// ---- EXPLANATION ----
// Without the g flag, match() returns a detailed result array for only the first match.
// Index 0 holds the full match, followed by the capture groups, plus
// .index and .input properties.
// The trap: it looks like a normal array, but it has these extra hidden
// properties. If you need group data, you cannot add the g flag, because g
// causes the group data to be lost.

// ---- CODE ----
const meetingNote = "Meeting on 2026-07-29 sharp";
const dateMatch = meetingNote.match(/([0-9]{4})-([0-9]{2})-([0-9]{2})/);

console.log("note ->", meetingNote);
console.log("full match ->", dateMatch[0]);
console.log("year group ->", dateMatch[1]);
console.log("month group ->", dateMatch[2]);
console.log("day group ->", dateMatch[3]);
console.log("match index ->", dateMatch.index);
console.log("array length ->", dateMatch.length);

// ---- OUTPUT ----
// note -> Meeting on 2026-07-29 sharp
// full match -> 2026-07-29
// year group -> 2026
// month group -> 07
// day group -> 29
// match index -> 11
// array length -> 4

// ---- ANSWER ----
// Without g, match() gives an array for the first match — [0] is the full match, followed by groups, plus .index.
