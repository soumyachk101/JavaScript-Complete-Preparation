/* =============================================================
   06-Functions / 01-function-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does putting the returned value on the next line after return break the code?

// ---- EXPLANATION ----
// ASI means Automatic Semicolon Insertion - JavaScript inserts semicolons on its own.
// If there's nothing else on the same line after `return`, the engine immediately
// treats it as `return;`, and the line below becomes orphaned.
// So the value comes back as undefined, without showing any error - this is a silent bug.
// Solution: keep the value on the same line as return, or open `(` right away.

// ---- CODE ----
function brokenTotal(unitPrice, quantity) {
  return
    unitPrice * quantity;
}

function correctTotal(unitPrice, quantity) {
  return unitPrice * quantity;
}

function correctObject(userName) {
  return {
    name: userName,
  };
}

console.log("broken ->", brokenTotal(100, 3));
console.log("correct ->", correctTotal(100, 3));
console.log("object ->", correctObject("Soumya"));

// ---- OUTPUT ----
// broken -> undefined
// correct -> 300
// object -> { name: 'Soumya' }

// ---- ANSWER ----
// A line break after return triggers ASI to insert a semicolon, so undefined is returned.
