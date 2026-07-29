/* =============================================================
   08-Strings / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write a function that truncates a string to a maximum length and adds
// "..." at the end, so the final result never exceeds that maximum length.

// ---- EXPLANATION ----
// First check if the string is longer than maxLength. If not, return it as-is.
// If it is longer, take slice(0, maxLength - 3) and add "..." — you must
// drop those three characters first, or the final result would exceed maxLength.
// Trap: writing slice(0, maxLength) + "..." makes the length maxLength + 3.

// ---- CODE ----
function truncateText(inputText, maxLength) {
  if (inputText.length <= maxLength) {
    return inputText;
  }
  const visiblePart = inputText.slice(0, maxLength - 3);
  return visiblePart + "...";
}

const longHeadline = "JavaScript strings are immutable";

console.log("Test 1 (limit 20):", truncateText(longHeadline, 20));
console.log("Test 1 length:", truncateText(longHeadline, 20).length);
console.log("Test 2 (limit 100):", truncateText(longHeadline, 100));
console.log("Test 3 (short text):", truncateText("hello", 10));

// ---- OUTPUT ----
// Test 1 (limit 20): JavaScript string...
// Test 1 length: 20
// Test 2 (limit 100): JavaScript strings are immutable
// Test 3 (short text): hello

// ---- ANSWER ----
// slice(0, maxLength - 3) + "..." — dropping those 3 characters first keeps the total length within maxLength.
