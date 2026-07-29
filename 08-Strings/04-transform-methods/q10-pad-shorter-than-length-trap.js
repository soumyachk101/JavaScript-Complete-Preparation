/* =============================================================
   08-Strings / 04-transform-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// What happens when you call padStart() or padEnd() with a target length
// that is smaller than the string you already have?

// ---- EXPLANATION ----
// Nothing happens — the original string is returned unchanged.
// padStart and padEnd only ADD characters; they never truncate.
// So padding is not a way to enforce a maximum width, only a minimum one.
// Trap: developers assume "pad to 5" means "exactly 5 characters". To get a
// hard maximum you must slice() first and pad afterwards.

// ---- CODE ----
const longCode = "ABCDEFGH";

console.log("original length      ->", longCode.length);
console.log("padStart to 5        ->", longCode.padStart(5, "0"));
console.log("padEnd to 5          ->", longCode.padEnd(5, "0"));
console.log("unchanged            ->", longCode.padStart(5, "0") === longCode);

const shortCode = "AB";
console.log("short padStart to 5  ->", shortCode.padStart(5, "0"));

function forceExactWidth(inputText, exactWidth) {
  return inputText.slice(0, exactWidth).padStart(exactWidth, "0");
}
console.log("forced exact width 5 ->", forceExactWidth(longCode, 5));

// ---- OUTPUT ----
// original length      -> 8
// padStart to 5        -> ABCDEFGH
// padEnd to 5          -> ABCDEFGH
// unchanged            -> true
// short padStart to 5  -> 000AB
// forced exact width 5 -> ABCDE

// ---- ANSWER ----
// padStart/padEnd set a MINIMUM width and never cut anything off.
// Combine slice() with pad() when you need an exact fixed width.
