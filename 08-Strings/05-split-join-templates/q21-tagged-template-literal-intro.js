/* =============================================================
   08-Strings / 05-split-join-templates / Q21
   ============================================================= */

// ---- QUESTION ----
// What arguments does a tag function receive from a tagged template literal?

// ---- BEKKHA (Bangla) ----
// Function-er naam-er por sorasori backtick likhle seta tagged template.
// Tag function pay: prothome text tukro-r array, tarpor ${ } er value gulo
// rest parameter hisebe. Text array-r length sob somoy value-r cheye ek beshi.
// Ekhane apni nijei thik korchen final string kemon hobe - eta-i asol power.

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
const taggedResult = highlight`Item ${productName} er dam ${productPrice} taka`;

console.log("final string    :", taggedResult);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Tag function prothom argument-e text tukro-r array pay, tarpor protita ${ } value pay.
