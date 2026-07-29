/* =============================================================
   06-Functions / 02-parameters-arguments / Q21
   ============================================================= */

// ---- QUESTION ----
// What exactly is passed when you send an object or array to a function?

// ---- EXPLANATION ----
// Passing an object or array sends a COPY of the reference in JavaScript --
// this style is called "pass by sharing". This means both the caller and the
// function point to the SAME object.
// So changing a property inside is visible outside too, but reassigning the
// parameter to a completely new object doesn't change the caller's variable.
// Common bug: assuming the function gets a safe copy of the object -- it doesn't.
// Another bug: being surprised when comparing with === -- it's true because it's the same reference.

// ---- CODE ----
const userProfile = { userName: "Soumya", cityName: "Kolkata" };

function checkSameReference(profileParam) {
  console.log("  same object as caller's?", profileParam === userProfile);
  profileParam.cityName = "Delhi";  // mutation -> visible outside
}

console.log("before:", userProfile);
checkSameReference(userProfile);
console.log("after mutation:", userProfile);

// Reassigning the parameter breaks the link -> caller keeps the old object
function reassignProfile(profileParam) {
  profileParam = { userName: "Rahul", cityName: "Mumbai" };
  console.log("  inside after reassign:", profileParam);
  console.log("  still same as caller's?", profileParam === userProfile);
}
reassignProfile(userProfile);
console.log("after reassign attempt:", userProfile, "(unchanged)");

// Arrays behave exactly the same
const cartItems = ["Book", "Pen"];
function pushItem(itemList) {
  itemList.push("Bag");
}
pushItem(cartItems);
console.log("cartItems after pushItem:", cartItems);

// Two separate objects with equal content are NOT the same reference
function compareTwo(firstObject, secondObject) {
  console.log("firstObject === secondObject ?", firstObject === secondObject);
}
compareTwo({ id: 1 }, { id: 1 });

// ---- OUTPUT ----
// before: { userName: 'Soumya', cityName: 'Kolkata' }
//   same object as caller's? true
// after mutation: { userName: 'Soumya', cityName: 'Delhi' }
//   inside after reassign: { userName: 'Rahul', cityName: 'Mumbai' }
//   still same as caller's? false
// after reassign attempt: { userName: 'Soumya', cityName: 'Delhi' } (unchanged)
// cartItems after pushItem: [ 'Book', 'Pen', 'Bag' ]
// firstObject === secondObject ? false

// ---- ANSWER ----
// Passing an object/array sends a copy of the reference, so both share the same object.
// Property changes are visible outside, but reassigning the parameter breaks that link.
