/* =============================================================
   08-Strings / 02-search-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does includes() return false when only the letter casing is different?

// ---- EXPLANATION ----
// includes() compares character by character exactly, so casing matters.
// "Keyboard" and "keyboard" are two different strings as far as JavaScript is concerned.
// The trap: user input doesn't always arrive in the same casing, so a raw
// comparison fails. Solution: apply toLowerCase() to both sides before comparing.

// ---- CODE ----
const productName = "Wireless Keyboard";

console.log("product ->", productName);
console.log("includes 'Keyboard' ->", productName.includes("Keyboard"));
console.log("includes 'keyboard' ->", productName.includes("keyboard"));
console.log("lowercased both ->", productName.toLowerCase().includes("keyboard"));

// ---- OUTPUT ----
// product -> Wireless Keyboard
// includes 'Keyboard' -> true
// includes 'keyboard' -> false
// lowercased both -> true

// ---- ANSWER ----
// includes() is case-sensitive; different casing gives false, so normalize with toLowerCase().
