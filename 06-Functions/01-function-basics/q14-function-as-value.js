/* =============================================================
   06-Functions / 01-function-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What does it mean that functions are first-class values in JavaScript?

// ---- EXPLANATION ----
// First-class means a function is also a value - just like a number or a string.
// It can be stored in a variable, copied, or given properties.
// Remember: `greetUser` refers to the function itself, and `greetUser()` refers to its result.
// Bug: if parentheses are added when passing a callback, the function's return value gets
// passed instead of the function, causing a "not a function" error.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const greetCopy = greetUser;
console.log("call via copy ->", greetCopy("Soumya"));
console.log("without parens ->", typeof greetUser);
console.log("with parens ->", typeof greetUser("Rahul"));

greetUser.language = "bangla";
console.log("function property ->", greetUser.language);

function runCallback(callbackFunction) {
  return callbackFunction("Amit");
}

console.log("passed correctly ->", runCallback(greetUser));

try {
  runCallback(greetUser("Amit"));
} catch (caughtError) {
  console.log("parens mistake ->", caughtError.message);
}

// ---- OUTPUT ----
// call via copy -> Hello Soumya
// without parens -> function
// with parens -> string
// function property -> bangla
// passed correctly -> Hello Amit
// parens mistake -> callbackFunction is not a function

// ---- ANSWER ----
// A function is a value - it can be stored in a variable, passed around, and given properties.
