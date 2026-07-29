/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does sorting a mixed-case name list with plain sort() give a strange order?

// ---- EXPLANATION ----
// Without a comparator, sort() uses UTF-16 code unit order.
// So all capitalized names come first, lowercase names after — not real
// alphabetical order. That's why "amit" ends up after "Zara".
// This surprise is a very common bug in production when sorting user lists.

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

// ---- ANSWER ----
// The default sort() uses code unit order, so all uppercase names come first.
// For real alphabetical order, you need to provide a comparator.
