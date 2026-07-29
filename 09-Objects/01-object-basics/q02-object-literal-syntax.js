/* =============================================================
   09-Objects / 01-object-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the syntax rules of an object literal, and when must a key be quoted?

// ---- EXPLANATION ----
// An object literal is written as "key: value" inside {}, with a comma
// after each pair.
// If the key is a valid identifier (no spaces, no dashes, doesn't start
// with a digit) then no quotes are needed. But a key like "publisher name"
// has a space, so it must be quoted.
// A trailing comma after the last pair doesn't cause an error — it's legal.

// ---- CODE ----
const bookDetails = {
  title: "You Don't Know JS",
  totalPages: 278,
  "publisher name": "O'Reilly",
  isAvailable: true,
};

console.log("normal key =", bookDetails.title);
console.log("quoted key =", bookDetails["publisher name"]);
console.log("whole book =", bookDetails);

// ---- OUTPUT ----
// normal key = You Don't Know JS
// quoted key = O'Reilly
// whole book = {
//   title: "You Don't Know JS",
//   totalPages: 278,
//   'publisher name': "O'Reilly",
//   isAvailable: true
// }

// ---- ANSWER ----
// {key: value} pairs, separated by commas; a key with spaces or special characters must be quoted.
