/* =============================================================
   12-ES6-Features / 03-template-literals / Q18
   ============================================================= */

// ---- QUESTION ----
// When is a plain + concatenation or an explicit String() call still the better
// choice over a template literal?

// ---- EXPLANATION ----
// Template literals are the default for sentences with several values, but they
// are not a rule that must be applied everywhere.
// One short label plus one value reads fine with +, joining many pieces belongs
// to array.join rather than to string building of any kind, and turning a
// single value into text is what String() is for.
// String() also handles null and undefined, while calling .toString() on them
// throws a TypeError.
// The trap is the opposite habit: appending inside a loop, with + or with a
// template, when join expresses the same thing in one line.

// ---- CODE ----
const itemCount = 3;

console.log("short concat is fine:", "Items: " + itemCount);
console.log("explicit conversion :", String(itemCount) + " items");
console.log("template is overkill here:", `${itemCount}`);

const rowLabels = [];
for (let i = 1; i <= 3; i++) {
  rowLabels.push("row" + i);
}
console.log("join beats appending:", rowLabels.join(", "));

console.log("String(null)     :", String(null));
console.log("String(undefined):", String(undefined));
try {
  const missingValue = null;
  console.log(missingValue.toString());
} catch (error) {
  console.log("null.toString() failed:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// short concat is fine: Items: 3
// explicit conversion : 3 items
// template is overkill here: 3
// join beats appending: row1, row2, row3
// String(null)     : null
// String(undefined): undefined
// null.toString() failed: TypeError - Cannot read properties of null (reading 'toString')

// ---- ANSWER ----
// Keep + for a single short label plus value, use String() for a lone
// conversion, and use array.join for many pieces - templates win when a
// sentence mixes several values.
