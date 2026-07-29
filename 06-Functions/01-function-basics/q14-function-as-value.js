/* =============================================================
   06-Functions / 01-function-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What does it mean that functions are first-class values in JavaScript?

// ---- BEKKHA (Bangla) ----
// First-class mane function-o ekta value - number ba string-er motoi.
// Take variable-e rakha jay, copy kora jay, property boshano jay.
// Mone rakhte hobe: `greetUser` mane function-tai, ar `greetUser()` mane result.
// Bug: callback dite giye bracket lagiye dile function-er bodole tar
// return value pathano hoy, tai "not a function" error ashe.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const greetCopy = greetUser;
console.log("copy diye call ->", greetCopy("Soumya"));
console.log("bracket chhara ->", typeof greetUser);
console.log("bracket soho ->", typeof greetUser("Rahul"));

greetUser.language = "bangla";
console.log("function-er property ->", greetUser.language);

function runCallback(callbackFunction) {
  return callbackFunction("Amit");
}

console.log("thik bhabe pass ->", runCallback(greetUser));

try {
  runCallback(greetUser("Amit"));
} catch (caughtError) {
  console.log("bracket bhul ->", caughtError.message);
}

// ---- OUTPUT ----
// copy diye call -> Hello Soumya
// bracket chhara -> function
// bracket soho -> string
// function-er property -> bangla
// thik bhabe pass -> Hello Amit
// bracket bhul -> callbackFunction is not a function

// ---- UTTOR (short answer) ----
// Function ekta value - variable-e rakha, pass kora, property boshano sob-i jay.
