/* =============================================================
   08-Strings / 02-search-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// Why must you write indexOf(...) !== -1 instead of relying on truthiness?

// ---- EXPLANATION ----
// If the substring is right at the start of the string, indexOf() returns
// 0 — and 0 is falsy.
// So writing if (text.indexOf(word)) skips the block even though there's a
// match. This mistake is the classic "0 trap" — a silent bug that throws no error.
// The correct way: use !== -1, or just take a boolean from includes() instead.

// ---- CODE ----
const greetingLine = "hello world";
const wordPosition = greetingLine.indexOf("hello");

console.log("position ->", wordPosition);

if (wordPosition) {
  console.log("truthy check -> found");
} else {
  console.log("truthy check -> NOT found (wrong!)");
}

if (wordPosition !== -1) {
  console.log("correct check -> found");
} else {
  console.log("correct check -> not found");
}

console.log("includes version ->", greetingLine.includes("hello"));

// ---- OUTPUT ----
// position -> 0
// truthy check -> NOT found (wrong!)
// correct check -> found
// includes version -> true

// ---- ANSWER ----
// Index 0 is falsy, so a truthy check fails; always write !== -1.
