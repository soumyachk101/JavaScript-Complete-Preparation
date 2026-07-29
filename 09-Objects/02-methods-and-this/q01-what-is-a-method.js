/* =============================================================
   09-Objects / 02-methods-and-this / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a method, and how is it different from a normal property?

// ---- EXPLANATION ----
// If a property's value is a function, it's called a method. There's no
// magic beyond that.
// Calling a method needs parentheses: obj.method(). Without them, you get
// the function itself, not its result — a very common beginner mistake.
// A method works with the object's own data, keeping related code organized in one place.

// ---- CODE ----
const calculatorTool = {
  brandName: "CasioClone",
  addNumbers: function (firstNumber, secondNumber) {
    return firstNumber + secondNumber;
  },
};

console.log("normal property =", calculatorTool.brandName);
console.log("method call =", calculatorTool.addNumbers(4, 6));
console.log("without parentheses =", typeof calculatorTool.addNumbers);

// ---- OUTPUT ----
// normal property = CasioClone
// method call = 10
// without parentheses = function

// ---- ANSWER ----
// A property whose value is a function is a method; calling it needs () parentheses.
