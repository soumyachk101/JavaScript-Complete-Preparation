/* =============================================================
   06-Functions / 03-arrow-functions / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when you use the `arguments` object inside an arrow function?

// ---- EXPLANATION ----
// A normal function has its own `arguments` object, which holds all passed values.
// An arrow function has NO own `arguments` -- just like `this`, it comes from the outer function.
// So writing `arguments` inside an arrow shows the outer function's arguments, not its own.
// Common bug: trying to count with `arguments.length` inside an arrow function
// -- gives a completely wrong answer, because it shows the enclosing function's argument count.

// ---- CODE ----
function normalCounter() {
  console.log("normal function arguments length:", arguments.length);
  console.log("normal function first argument:", arguments[0]);
}
normalCounter("alpha", "beta", "gamma");

function outerLogger() {
  const innerArrow = () => {
    console.log("arrow arguments length:", arguments.length);
    console.log("arrow arguments[0]:", arguments[0]);
  };
  innerArrow("arrow-own-value");
}
outerLogger("outer-one", "outer-two");

// ---- OUTPUT ----
// normal function arguments length: 3
// normal function first argument: alpha
// arrow arguments length: 2
// arrow arguments[0]: outer-one

// ---- ANSWER ----
// An arrow function has no own `arguments` object, it sees the outer function's.
// So `arguments` can't be used to count arguments inside an arrow.
