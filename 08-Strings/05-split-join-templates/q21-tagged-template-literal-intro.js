/* =============================================================
   08-Strings / 05-split-join-templates / Q21
   ============================================================= */

// ---- QUESTION ----
// What arguments does a tag function receive from a tagged template literal?

// ---- EXPLANATION ----
// Writing a backtick string directly after a function name makes it a tagged template.
// The tag function receives: first, an array of the text pieces, then the
// ${ } values as rest parameters. The text array's length is always one
// more than the number of values.
// This is where you decide exactly how the final string should look — that's its real power.

// ---- CODE ----
function highlight(textParts, ...insertedValues) {
  console.log("text parts      :", JSON.stringify(textParts));
  console.log("inserted values :", JSON.stringify(insertedValues));
  return textParts.reduce(
    (built, part, index) =>
      built + part + (index < insertedValues.length ? "**" + insertedValues[index] + "**" : ""),
    ""
  );
}

const productName = "laptop";
const productPrice = 55000;
const taggedResult = highlight`Item ${productName} costs ${productPrice} taka`;

console.log("final string    :", taggedResult);

// ---- OUTPUT ----
// text parts      : ["Item "," costs "," taka"]
// inserted values : ["laptop",55000]
// final string    : Item **laptop** costs **55000** taka

// ---- ANSWER ----
// The tag function's first argument is the array of text pieces, followed by each ${ } value.
