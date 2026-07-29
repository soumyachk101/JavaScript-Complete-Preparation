/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q12
   ============================================================= */

// ---- QUESTION ----
// Where does JavaScript convert values to boolean automatically?

// ---- EXPLANATION ----
// In every place that needs a yes/no answer: if conditions, while conditions,
// the ternary operator, and the operands of && || !.
// That is why you never have to write `if (Boolean(value))` - the conversion
// is already happening, using the same eight-falsy-value rule.

// ---- CODE ----
const userInput = "";

if (userInput) console.log("if branch"); else console.log("if: empty string is falsy");

console.log("ternary:", userInput ? "has text" : "no text");
console.log("with || :", userInput || "fallback used");
console.log("with && :", userInput && "never reached");
console.log("with !  :", !userInput);

let counter = 3;
while (counter) {
  counter--;
}
console.log("while stopped when counter became falsy:", counter);

// ---- OUTPUT ----
// if: empty string is falsy
// ternary: no text
// with || : fallback used
// with && : 
// with !  : true
// while stopped when counter became falsy: 0

// ---- ANSWER ----
// In if, while, ternary and the logical operators - all using the same falsy
// rules.
