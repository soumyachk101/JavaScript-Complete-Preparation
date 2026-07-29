/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does sorting a mixed-case name list with plain sort() give a strange order?

// ---- BEKKHA (Bangla) ----
// Comparator chhara sort() UTF-16 code unit order use kore.
// Tai sob capital-letter name age chole ashe, lowercase name pore -
// alphabet order-e noy. Ei jonno "amit" "Zara"-r pore chole jay.
// Ei surprise-ta production-e user list-e bhishon common bug.

// ---- CODE ----
const studentNames = ["amit", "Zara", "Bikash", "chandan", "Ankit"];
const defaultSorted = [...studentNames].sort();

console.log("original list ->", studentNames.join(", "));
console.log("default sort  ->", defaultSorted.join(", "));

console.log("first char codes ->", defaultSorted.map((name) => name.charCodeAt(0)).join(", "));

// ---- OUTPUT ----
// original list -> amit, Zara, Bikash, chandan, Ankit
// default sort  -> Ankit, Bikash, Zara, amit, chandan
// first char codes -> 65, 66, 90, 97, 99

// ---- UTTOR (short answer) ----
// Default sort() code unit order use kore, tai sob uppercase name age ashe.
// Alphabet order chaile comparator dite hobe.
