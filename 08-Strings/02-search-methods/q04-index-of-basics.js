/* =============================================================
   08-Strings / 02-search-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// How does indexOf() report the position of a substring inside a string?

// ---- BEKKHA (Bangla) ----
// indexOf() first match-er starting index return kore, 0 theke gona hoy.
// Boolean noy -- number ashe, tai position dorkar hole indexOf() use koro.
// Trap: eta first match-i dey, porer gulo dhorte hole loop lagbe.
// Multi-character substring dile match-er prothom character-er index ashe.

// ---- CODE ----
const emailAddress = "soumya@example.com";

console.log("email ->", emailAddress);
console.log("index of @ ->", emailAddress.indexOf("@"));
console.log("index of example ->", emailAddress.indexOf("example"));
console.log("username part ->", emailAddress.slice(0, emailAddress.indexOf("@")));

// ---- OUTPUT ----
// email -> soumya@example.com
// index of @ -> 6
// index of example -> 7
// username part -> soumya

// ---- UTTOR (short answer) ----
// indexOf() first match-er start index dey, 0-based; boolean noy.
