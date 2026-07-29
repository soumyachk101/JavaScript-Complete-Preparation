/* =============================================================
   06-Functions / 01-function-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a function declaration and a function expression?

// ---- BEKKHA (Bangla) ----
// Function declaration hocche `function naam() {}` - eta nijei ekta statement.
// Function expression hocche jokhon function-take kono variable-e value hisebe
// boshai, jemon `const naam = function () {}`.
// Dekhte prai eki rokom, kintu declaration puro hoisted hoy ar expression hoy na.
// Notun learner-ra ei parthokko na bujhe "not a function" error khay.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const greetAdmin = function (adminName) {
  return "Hello admin " + adminName;
};

console.log("declaration ->", greetUser("Soumya"));
console.log("expression  ->", greetAdmin("Rahul"));
console.log("dutoi typeof ->", typeof greetUser, typeof greetAdmin);

// ---- OUTPUT ----
// declaration -> Hello Soumya
// expression  -> Hello admin Rahul
// dutoi typeof -> function function

// ---- UTTOR (short answer) ----
// Declaration nijei statement, expression ekta value ja variable-e boshe.
// Kaaj eki, kintu hoisting-e parthokko ache.
