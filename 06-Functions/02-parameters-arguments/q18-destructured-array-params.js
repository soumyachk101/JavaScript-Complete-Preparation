/* =============================================================
   06-Functions / 02-parameters-arguments / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you destructure an array in the parameter list, and how is it
// different from object destructuring?

// ---- BEKKHA (Bangla) ----
// Array destructuring POSITION dekhe kaj kore, naam dekhe noy -- tai [firstItem,
// secondItem] mane index 0 ar index 1.
// Object destructuring naam dekhe, tai order matter kore na. Array e order-i sob.
// Comma diye position skip kora jay, ar rest diye baki gulo dhora jay.
// Common bug: array chotto hole missing position undefined dey chup chap, ar
// argument na dile "is not iterable" TypeError ase -- tai = [] default dorkar.

// ---- CODE ----
function showCoordinates([latitudeValue, longitudeValue]) {
  console.log("latitudeValue:", latitudeValue, "| longitudeValue:", longitudeValue);
}
showCoordinates([22.57, 88.36]);

// Position matters -> swapping the array swaps the meaning
showCoordinates([88.36, 22.57]);

// Missing positions become undefined
showCoordinates([22.57]);

// Skipping positions with holes, plus rest
function showPodium([goldWinner, , bronzeWinner, ...otherRunners]) {
  console.log("goldWinner:", goldWinner, "| bronzeWinner:", bronzeWinner, "| otherRunners:", otherRunners);
}
showPodium(["Soumya", "Rahul", "Anita", "Karim", "Riya"]);

// Defaults per position and for the whole array
function showRgbColor([redValue = 0, greenValue = 0, blueValue = 0] = []) {
  console.log("rgb(" + redValue + ", " + greenValue + ", " + blueValue + ")");
}
showRgbColor([255, 128]);
showRgbColor();

// No default -> non-iterable argument throws
function noArrayDefault([firstItem]) {
  return firstItem;
}
try {
  noArrayDefault();
} catch (error) {
  console.log("Caught error:", error.message);
}

// Very handy with Object.entries
const priceEntries = Object.entries({ Book: 250, Pen: 20 });
priceEntries.forEach(function ([productName, unitPrice]) {
  console.log(productName, "costs", unitPrice);
});

// ---- OUTPUT ----
// latitudeValue: 22.57 | longitudeValue: 88.36
// latitudeValue: 88.36 | longitudeValue: 22.57
// latitudeValue: 22.57 | longitudeValue: undefined
// goldWinner: Soumya | bronzeWinner: Anita | otherRunners: [ 'Karim', 'Riya' ]
// rgb(255, 128, 0)
// rgb(0, 0, 0)
// Caught error: undefined is not iterable (cannot read property Symbol(Symbol.iterator))
// Book costs 250
// Pen costs 20

// ---- UTTOR (short answer) ----
// Array destructuring position dekhe kaj kore, object destructuring naam dekhe.
// Argument na dile "not iterable" TypeError ase, tai "= []" default dao.
