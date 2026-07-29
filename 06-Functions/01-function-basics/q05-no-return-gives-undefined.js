/* =============================================================
   06-Functions / 01-function-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What value comes back from a function that has no return statement?

// ---- BEKKHA (Bangla) ----
// Jodi function-e return na thake, JavaScript nijei `undefined` ferot dey.
// Khali `return;` likhleo eki - undefined ashe.
// Bug ashe jokhon keu ei undefined-er upor `.length` ba math chalay,
// karon undefined * 2 hoy NaN, ar undefined.length hoy TypeError.

// ---- CODE ----
function saveUserProfile(userName) {
  console.log("profile save hocche:", userName);
}

function stopEarly(userName) {
  console.log("stop kora hocche:", userName);
  return;
}

const saveResult = saveUserProfile("Soumya");
const stopResult = stopEarly("Rahul");

console.log("saveResult ->", saveResult);
console.log("stopResult ->", stopResult);
console.log("undefined niye math ->", saveResult * 2);

try {
  console.log(saveResult.length);
} catch (caughtError) {
  console.log("caught ->", caughtError.message);
}

// ---- OUTPUT ----
// profile save hocche: Soumya
// stop kora hocche: Rahul
// saveResult -> undefined
// stopResult -> undefined
// undefined niye math -> NaN
// caught -> Cannot read properties of undefined (reading 'length')

// ---- UTTOR (short answer) ----
// return na thakle function undefined ferot dey, tai hishab korle NaN ba error.
