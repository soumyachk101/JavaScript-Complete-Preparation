/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens to a var and to a let that are declared inside an if block?

// ---- EXPLANATION ----
// An if body is a block, so a let or const inside it disappears at the closing
// brace.
// A var inside an if body is hoisted to the top of the surrounding function, so
// the name exists everywhere in that function.
// Worse, if the branch never runs, the var name still exists and holds
// undefined, which reads like a real value.
// ES6 block scope removes that whole class of confusion.
// The trap is a var that "works" only because the branch happened to run during
// testing.

// ---- CODE ----
function describeStock(quantity) {
  console.log("--- describeStock(" + quantity + ") ---");

  if (quantity > 0) {
    var legacyStatus = "in stock";
    let modernStatus = "in stock";
    console.log("inside the if:", legacyStatus, "|", modernStatus);
  }

  console.log("after the if, var is visible:", legacyStatus);

  try {
    console.log(modernStatus);
  } catch (error) {
    console.log("after the if, let is not ->", error.constructor.name + ":", error.message);
  }
}

describeStock(4);
describeStock(0);

// ---- OUTPUT ----
// --- describeStock(4) ---
// inside the if: in stock | in stock
// after the if, var is visible: in stock
// after the if, let is not -> ReferenceError: modernStatus is not defined
// --- describeStock(0) ---
// after the if, var is visible: undefined
// after the if, let is not -> ReferenceError: modernStatus is not defined

// ---- ANSWER ----
// A let inside an if body dies with the block, while a var escapes to the whole
// function and quietly reads as undefined when the branch never ran.
