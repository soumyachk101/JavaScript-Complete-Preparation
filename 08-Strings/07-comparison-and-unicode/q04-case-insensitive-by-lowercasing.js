/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you compare two strings while ignoring their letter case?

// ---- EXPLANATION ----
// You need to bring both strings to the same case before comparing —
// usually with toLowerCase(). Lowercasing just one side won't work.
// This step is mandatory when matching a login email or username,
// otherwise "Soumya" and "soumya" would be treated as different users.

// ---- CODE ----
const typedEmail = "Soumya@Example.COM";
const savedEmail = "soumya@example.com";

console.log("direct compare ->", typedEmail === savedEmail);
console.log("lowercased typed ->", typedEmail.toLowerCase());
console.log("case-insensitive compare ->", typedEmail.toLowerCase() === savedEmail.toLowerCase());

const inputCity = "  KOLKATA ";
const storedCity = "kolkata";
console.log("trim + lowercase compare ->", inputCity.trim().toLowerCase() === storedCity);

// ---- OUTPUT ----
// direct compare -> false
// lowercased typed -> soumya@example.com
// case-insensitive compare -> true
// trim + lowercase compare -> true

// ---- ANSWER ----
// Apply toLowerCase() to both sides, then compare with ===.
// Apply trim() first too if needed.
