/* =============================================================
   06-Functions / 03-arrow-functions / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the basic syntax of an arrow function and how do you call it?

// ---- EXPLANATION ----
// An arrow function is a short syntax for creating functions: (params) => body.
// The `function` keyword isn't needed, so the code is shorter and easier to read.
// If the body is a single-line expression, the value is returned even without writing `return`.
// Common bug: many beginners think an arrow function behaves exactly like a
// normal function, but it's different regarding `this`, `arguments`, `new` --
// we'll see that later.

// ---- CODE ----
const greetUser = (userName) => "Hello, " + userName + "!";
const addPrices = (firstPrice, secondPrice) => firstPrice + secondPrice;

console.log("greetUser result:", greetUser("Soumya"));
console.log("addPrices result:", addPrices(120, 80));
console.log("typeof greetUser:", typeof greetUser);

// ---- OUTPUT ----
// greetUser result: Hello, Soumya!
// addPrices result: 200
// typeof greetUser: function

// ---- ANSWER ----
// Arrow function = (params) => body, a short syntax.
// With a single-line expression body, the return happens automatically.
