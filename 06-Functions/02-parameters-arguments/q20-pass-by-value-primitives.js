/* =============================================================
   06-Functions / 02-parameters-arguments / Q20
   ============================================================= */

// ---- QUESTION ----
// When you pass a primitive to a function and reassign the parameter inside,
// does the caller's variable change?

// ---- BEKKHA (Bangla) ----
// Primitive (number, string, boolean, null, undefined, symbol, bigint) always
// pass-by-VALUE -- function ekta COPY pay.
// Tai parameter ke bhitore reassign korle shudhu local copy bodlay, baire er
// original variable ekdom age er motoi thake.
// Common bug: mone kora function er bhitore counter++ korle baire er counter
// barbe -- barbe na. Function theke notun value RETURN kore baire assign korte hobe.
// Ei rule object er khetreo prozojjo -- parameter reassign korle caller er
// variable bodlay na (dekho Q21 ar Q22).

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

// ---- UTTOR (short answer) ----
// Primitive copy hisebe jay, tai parameter reassign korle caller er variable bodlay na.
// Notun value chaile function theke return kore baire assign koro.
