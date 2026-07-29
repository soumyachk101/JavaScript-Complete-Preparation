/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q09
   ============================================================= */

// ---- QUESTION ----
// What does the !! idiom do, and when do you actually need it?

// ---- EXPLANATION ----
// One ! converts to boolean and flips it; a second ! flips it back, so !!value
// is simply "the truthiness of value as a real boolean".
// You do NOT need it inside an if, because if already coerces. You DO need it
// when you must RETURN or STORE a clean boolean, for example in an API
// response or a React prop.

// ---- CODE ----
const userInput = "hello";

console.log("!userInput  :", !userInput);
console.log("!!userInput :", !!userInput);
console.log("Boolean()   :", Boolean(userInput));

function hasNameBad(user) {
  return user.name;            // returns the name, not a boolean
}
function hasNameGood(user) {
  return !!user.name;          // always true or false
}

const currentUser = { name: "Soumya" };
console.log("bad version returns :", hasNameBad(currentUser));
console.log("good version returns:", hasNameGood(currentUser));
console.log("good version on empty:", hasNameGood({ name: "" }));

// ---- OUTPUT ----
// !userInput  : false
// !!userInput : true
// Boolean()   : true
// bad version returns : Soumya
// good version returns: true
// good version on empty: false

// ---- ANSWER ----
// !! converts any value to a real boolean; needed when returning or storing a
// boolean, not inside an if.
