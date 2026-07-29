/* =============================================================
   06-Functions / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// What does this program print when a function declaration and a function
// expression are both used before the line where they are written, and why?

// ---- EXPLANATION ----
// A function declaration is fully hoisted, so it can be called before its definition line.
// But for `var expressionGreeting = function(){}`, only the `var` name is
// hoisted, not the value -> so typeof early on gives "undefined".
// Common bug: a student thinks all functions are hoisted, then calling it gives an "is not a function" TypeError.
// Remember: declaration = name + body hoisted, expression = only the name hoisted.

// ---- CODE ----
console.log("typeof declaredGreeting ->", typeof declaredGreeting);
console.log("typeof expressionGreeting ->", typeof expressionGreeting);

try {
  expressionGreeting();
} catch (error) {
  console.log("caught:", error.message);
}

function declaredGreeting() {
  return "hello from declaration";
}

var expressionGreeting = function () {
  return "hello from expression";
};

console.log(declaredGreeting());
console.log(expressionGreeting());

// ---- OUTPUT ----
// typeof declaredGreeting -> function
// typeof expressionGreeting -> undefined
// caught: expressionGreeting is not a function
// hello from declaration
// hello from expression

// ---- ANSWER ----
// A declaration is ready ahead of time, an expression stays undefined until the assignment line is reached.
// So calling an expression before its definition gives a TypeError.
