/* =============================================================
   08-Strings / 02-search-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// What does match() return when the regex has no g flag?

// ---- BEKKHA (Bangla) ----
// g flag chhara match() ekta detailed result array dey shudhu first match-er jonno.
// Index 0-e full match, tarpor capture group gulo -- sathe .index ar .input property.
// Trap: eta normal array-r moto lage kintu extra property gulo lukono thake.
// Group data dorkar hole g flag deoya jabe na, karon g dile group hariye jay.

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

// ---- UTTOR (short answer) ----
// g chhara match() first match-er array dey -- [0] full match, porer gulo group, sathe .index.
