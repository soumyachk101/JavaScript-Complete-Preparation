/* =============================================================
   09-Objects / 01-object-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What is object shorthand property syntax and when can you use it?

// ---- BEKKHA (Bangla) ----
// Jodi key-r naam ar variable-er naam ek-i hoy, tahole {name: name} na likhe
// sudhu {name} likhle-i hoy. ES6-er shorthand.
// Eta sudhu tokhon-i cholbe jokhon duito naam hubohu ek. Alada hole purono style lagbe.
// Function theke object return korar somoy ei syntax code onek chhoto kore.

// ---- CODE ----
const productName = "Mouse";
const productPrice = 450;
const stockCount = 12;

const longWay = { productName: productName, productPrice: productPrice };
const shortWay = { productName, productPrice, stockCount };

console.log("purono style =", longWay);
console.log("shorthand    =", shortWay);
console.log("mix korao jay =", { productName, discount: 10 });

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Key ar variable naam ek hole {name} likhlei {name: name} hoye jay.
