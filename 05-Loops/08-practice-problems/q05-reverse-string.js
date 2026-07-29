/* =============================================================
   05-Loops / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Reverse a string using a loop, and also with a one-line trick.

// ---- BEKKHA (Bangla) ----
// String IMMUTABLE, mane text[0] = "x" kaj kore na. Tai notun string
// banate hoy. Loop-e sesh theke suru porjonto ghure jog koro — index
// length - 1 theke suru, karon length-1 hocche sesh index. Ek line-e
// korte chaile split("") -> reverse() -> join("").

// ---- CODE ----
const originalText = "javascript";

let reversedText = "";
for (let currentIndex = originalText.length - 1; currentIndex >= 0; currentIndex--) {
  reversedText += originalText[currentIndex];
}

console.log("Original:", originalText);
console.log("Loop diye ulta:", reversedText);
console.log("One line-e ulta:", originalText.split("").reverse().join(""));

// String bodlano jay na
const testText = "abc";
testText[0] = "z";
console.log("Bodlanor cheshtar por:", testText);

// ---- OUTPUT ----
// Original: javascript
// Loop diye ulta: tpircsavaj
// One line-e ulta: tpircsavaj
// Bodlanor cheshtar por: abc

// ---- UTTOR (short answer) ----
// String bodlano jay na, notun banate hoy; sesh index = length - 1.
