/* =============================================================
   08-Strings / 04-transform-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// What exactly does trim() remove from a string, and what does it leave alone?

// ---- EXPLANATION ----
// trim() removes whitespace from BOTH ends only — spaces, tabs, newlines.
// It never touches whitespace in the middle, so "a   b" keeps its gap.
// Like every string method it returns a new string; the original stays intact.
// Trap: an all-whitespace string trims down to "", which is falsy — that is
// exactly how you detect a form field the user left effectively blank.

// ---- CODE ----
const paddedComment = "   great   product   \n";

console.log("raw length     ->", paddedComment.length);
console.log("trimmed length ->", paddedComment.trim().length);
console.log("trimmed value  ->", JSON.stringify(paddedComment.trim()));
console.log("original still ->", JSON.stringify(paddedComment));

const blankLookingInput = "  \t \n ";
console.log("blank trims to ->", JSON.stringify(blankLookingInput.trim()));
console.log("is it empty    ->", blankLookingInput.trim().length === 0);

// ---- OUTPUT ----
// raw length     -> 22
// trimmed length -> 15
// trimmed value  -> "great   product"
// original still -> "   great   product   \n"
// blank trims to -> ""
// is it empty    -> true

// ---- ANSWER ----
// trim() strips whitespace from both ends and returns a new string.
// Inner spacing is untouched, so use it to detect blank-looking input.
