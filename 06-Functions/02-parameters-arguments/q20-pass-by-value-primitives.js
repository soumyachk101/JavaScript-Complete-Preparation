/* =============================================================
   06-Functions / 02-parameters-arguments / Q20
   ============================================================= */

// ---- QUESTION ----
// When you pass a primitive to a function and reassign the parameter inside,
// does the caller's variable change?

// ---- EXPLANATION ----
// Primitives (number, string, boolean, null, undefined, symbol, bigint) are
// always passed by VALUE -- the function gets a COPY.
// So reassigning the parameter inside only changes the local copy; the
// original variable outside stays exactly the same.
// Common bug: assuming counter++ inside a function increases the outer counter
// -- it doesn't. You must RETURN the new value from the function and assign it outside.
// This rule also applies to objects -- reassigning the parameter doesn't
// change the caller's variable (see Q21 and Q22).

// ---- CODE ----
let totalScore = 100;

function addBonus(currentScore) {
  console.log("  inside start -> currentScore:", currentScore);
  currentScore = currentScore + 50;   // only the local copy changes
  console.log("  inside end   -> currentScore:", currentScore);
  return currentScore;
}

console.log("before call -> totalScore:", totalScore);
const updatedScore = addBonus(totalScore);
console.log("after call  -> totalScore:", totalScore, "(unchanged)");
console.log("returned value assigned -> updatedScore:", updatedScore);

// The right way -> take the returned value back
totalScore = addBonus(totalScore);
console.log("after reassign -> totalScore:", totalScore);

// Strings behave the same way
let userName = "soumya";
function shoutName(nameValue) {
  nameValue = nameValue.toUpperCase();
  return nameValue;
}
console.log("shoutName returns:", shoutName(userName), "| original userName:", userName);

// Even reassigning an OBJECT parameter does not touch the caller's variable
let cartItems = ["Book"];
function replaceCart(itemList) {
  itemList = ["Pen", "Bag"];  // rebinding the parameter, not the caller's array
  console.log("  inside -> itemList:", itemList);
}
replaceCart(cartItems);
console.log("after replaceCart -> cartItems:", cartItems, "(unchanged)");

// ---- OUTPUT ----
// before call -> totalScore: 100
//   inside start -> currentScore: 100
//   inside end   -> currentScore: 150
// after call  -> totalScore: 100 (unchanged)
// returned value assigned -> updatedScore: 150
//   inside start -> currentScore: 100
//   inside end   -> currentScore: 150
// after reassign -> totalScore: 150
// shoutName returns: SOUMYA | original userName: soumya
//   inside -> itemList: [ 'Pen', 'Bag' ]
// after replaceCart -> cartItems: [ 'Book' ] (unchanged)

// ---- ANSWER ----
// A primitive is passed as a copy, so reassigning the parameter doesn't change the caller's variable.
// To get a new value, return it from the function and assign it outside.
