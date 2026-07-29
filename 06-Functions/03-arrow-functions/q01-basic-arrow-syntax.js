/* =============================================================
   06-Functions / 03-arrow-functions / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the basic syntax of an arrow function and how do you call it?

// ---- BEKKHA (Bangla) ----
// Arrow function holo function bananor short syntax: (params) => body.
// Ekhane `function` keyword lagbe na, tai code choto ar porar shuvidha hoy.
// Body jodi ek line expression hoy, tahole `return` na likhleo value return hoy.
// Common bug: onek beginner bhabe arrow function ekdom normal function er moto,
// kintu `this`, `arguments`, `new` er khetre eta alada -- eta pore dekhbo.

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

// ---- UTTOR (short answer) ----
// Arrow function = (params) => body, ekta choto syntax.
// Ek line expression body hole automatic return hoye jay.
