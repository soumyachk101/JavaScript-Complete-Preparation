/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q01
   ============================================================= */

// ---- QUESTION ----
// What do the words "truthy" and "falsy" mean in JavaScript, and why can an
// `if` statement accept values that are not real booleans?

// ---- EXPLANATION ----
// Writing `if (condition)` works even when condition isn't a boolean.
// JS coerces that value to a boolean on its own.
// A value that becomes true after coercion is called truthy.
// A value that becomes false after coercion is called falsy.
// So numbers, strings, arrays, objects - anything can be put inside an if.
// Remember: truthy/falsy doesn't mean exactly true/false, it means "converted to a boolean".

// ---- CODE ----
const userName = "Soumya";
const emptyName = "";

console.log("userName =", userName);
if (userName) {
  console.log("userName is truthy -> block ran");
}

console.log("emptyName =", JSON.stringify(emptyName));
if (emptyName) {
  console.log("This line will never print");
} else {
  console.log("emptyName is falsy -> else block ran");
}

const itemCount = 3;
console.log("itemCount =", itemCount, "-> as a boolean", Boolean(itemCount));

const zeroCount = 0;
console.log("zeroCount =", zeroCount, "-> as a boolean", Boolean(zeroCount));

// ---- OUTPUT ----
// userName = Soumya
// userName is truthy -> block ran
// emptyName = ""
// emptyName is falsy -> else block ran
// itemCount = 3 -> as a boolean true
// zeroCount = 0 -> as a boolean false

// ---- ANSWER ----
// Truthy = becomes true when converted to a boolean, falsy = becomes false.
// JS automatically coerces the if condition, so non-boolean values work too.
