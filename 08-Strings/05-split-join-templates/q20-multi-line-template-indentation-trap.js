/* =============================================================
   08-Strings / 05-split-join-templates / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does a multi-line template literal keep the code indentation inside the string?

// ---- EXPLANATION ----
// A template literal keeps exactly what it sees — newlines and leading
// spaces all become part of the string. If your code is neatly indented,
// that space ends up in the output too — a big trap when building HTML or
// email text. Fix: write the lines flush against the left, or trim() each line.

// ---- CODE ----
function buildMessageIndented(personName) {
  return `Hello ${personName},
    this line was indented in the code.`;
}

function buildMessageClean(personName) {
  return `Hello ${personName},
this line has no indentation.`;
}

const indentedText = buildMessageIndented("Soumya");

console.log("indented version:");
console.log(indentedText);
console.log("clean version:");
console.log(buildMessageClean("Soumya"));
console.log("indented line 2 length:", indentedText.split("\n")[1].length);
console.log("length after trim :", indentedText.split("\n")[1].trim().length);

// ---- OUTPUT ----
// indented version:
// Hello Soumya,
//     this line was indented in the code.
// clean version:
// Hello Soumya,
// this line has no indentation.
// indented line 2 length: 39
// length after trim : 35

// ---- ANSWER ----
// A template literal preserves newlines and leading spaces exactly, so indentation ends up inside the string.
