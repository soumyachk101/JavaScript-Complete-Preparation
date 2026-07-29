/* =============================================================
   08-Strings / 05-split-join-templates / Q07
   ============================================================= */

// ---- QUESTION ----
// What extra items appear in the result when the split regex has a capture group?

// ---- EXPLANATION ----
// With a normal regex separator, it doesn't appear in the result — it's discarded.
// But if the regex has a capture group ( ), the separator itself gets
// included in the array too.
// This is very useful when you need the operators, like for a calculator input.
// Trap: the index count doubles — even indexes are values, odd indexes are separators.

// ---- CODE ----
const formulaText = "12+7-3";
const withoutGroup = formulaText.split(/[+-]/);
const withGroup = formulaText.split(/([+-])/);

console.log("without a group    :", JSON.stringify(withoutGroup));
console.log("with a group      :", JSON.stringify(withGroup));
console.log("numbers only   :", JSON.stringify(withGroup.filter((_, index) => index % 2 === 0)));
console.log("operators only :", JSON.stringify(withGroup.filter((_, index) => index % 2 === 1)));

// ---- OUTPUT ----
// without a group    : ["12","7","3"]
// with a group      : ["12","+","7","-","3"]
// numbers only   : ["12","7","3"]
// operators only : ["+","-"]

// ---- ANSWER ----
// With a capture group, the separators are kept in the result array too, interleaved with the values.
