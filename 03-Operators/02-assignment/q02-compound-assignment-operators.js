/* =============================================================
   03-Operators / 02-assignment / Q02
   ============================================================= */

// ---- QUESTION ----
// What do the compound operators += -= *= /= %= **= do?

// ---- EXPLANATION ----
// Each is shorthand: "total += 5" means "total = total + 5". The same pattern
// holds for -= *= /= %= and **=.
// They read the current value, apply the operation, and store the result back
// into the same variable.
// Because += reuses the + operator, it inherits + string behaviour: if the
// variable holds a string, += concatenates instead of adding.
// A const variable cannot be reassigned, so compound operators throw on it.

// ---- CODE ----
let runningTotal = 100;
console.log("start        :", runningTotal);

runningTotal += 25;
console.log("after += 25  :", runningTotal);

runningTotal -= 10;
console.log("after -= 10  :", runningTotal);

runningTotal *= 2;
console.log("after *= 2   :", runningTotal);

runningTotal /= 4;
console.log("after /= 4   :", runningTotal);

runningTotal %= 40;
console.log("after %= 40  :", runningTotal);

runningTotal **= 2;
console.log("after **= 2  :", runningTotal);

// += on a string concatenates - a common accidental bug with form input.
let quantityFromForm = "3";
quantityFromForm += 1;
console.log("string += 1  :", quantityFromForm, "| type:", typeof quantityFromForm);

// const cannot be reassigned, so compound operators throw.
const maximumRetries = 3;
try {
  eval("maximumRetries += 1");
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// ---- OUTPUT ----
// start        : 100
// after += 25  : 125
// after -= 10  : 115
// after *= 2   : 230
// after /= 4   : 57.5
// after %= 40  : 17.5
// after **= 2  : 306.25
// string += 1  : 31 | type: string
// caught: TypeError: Assignment to constant variable.

// ---- ANSWER ----
// Compound operators are shorthand for "variable = variable OP value", and +=
// concatenates whenever the variable holds a string.
