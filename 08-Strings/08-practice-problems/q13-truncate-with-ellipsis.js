/* =============================================================
   08-Strings / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write a function that truncates a string to a maximum length and adds
// "..." at the end, so the final result never exceeds that maximum length.

// ---- BEKKHA (Bangla) ----
// Age check koro string maxLength theke boro kina. Na hole jemon ache
// temon return koro.
// Boro hole slice(0, maxLength - 3) niye "..." jog koro - tin character
// baad na dile final result maxLength ceriye jabe.
// Trap: slice(0, maxLength) + "..." likhle length maxLength + 3 hoye jay.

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
// placeholder

// ---- UTTOR (short answer) ----
// slice(0, maxLength - 3) + "..." - tin character age-i chhete dile total
// length maxLength-er moddhei thake.
