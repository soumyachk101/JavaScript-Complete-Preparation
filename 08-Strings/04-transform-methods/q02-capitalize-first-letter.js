/* =============================================================
   08-Strings / 04-transform-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you capitalize only the first letter of a word while forcing the
// rest of it to lower case?

// ---- EXPLANATION ----
// JavaScript has no built-in capitalize(), so you build it from two slices:
// charAt(0).toUpperCase() plus slice(1).toLowerCase().
// Lower-casing the tail matters — without it "jOHN" would stay "JOHN".
// Trap: an empty string has no charAt(0), but both charAt and slice return
// "" safely, so the function still works without a crash.

// ---- CODE ----
function capitalizeWord(inputWord) {
  return inputWord.charAt(0).toUpperCase() + inputWord.slice(1).toLowerCase();
}

console.log("plain word  ->", capitalizeWord("banana"));
console.log("all caps    ->", capitalizeWord("BANANA"));
console.log("mixed case  ->", capitalizeWord("bANaNa"));
console.log("single char ->", capitalizeWord("k"));
console.log("empty text  ->", JSON.stringify(capitalizeWord("")));

// ---- OUTPUT ----
// plain word  -> Banana
// all caps    -> Banana
// mixed case  -> Banana
// single char -> K
// empty text  -> ""

// ---- ANSWER ----
// Capitalize with charAt(0).toUpperCase() + slice(1).toLowerCase().
// Lower-casing the tail is what makes messy input come out clean.
