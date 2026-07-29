/* =============================================================
   06-Functions / 02-parameters-arguments / Q21
   ============================================================= */

// ---- QUESTION ----
// What exactly is passed when you send an object or array to a function?

// ---- BEKKHA (Bangla) ----
// Object ar array pathale JavaScript reference er ekta COPY pathay -- ei style ke
// bole "pass by sharing". Mane caller ar function duijoni EK-i object ke point kore.
// Tai bhitore property change korle baire o dekha jay, kintu parameter ke puro
// notun object diye reassign korle caller er variable bodlay na.
// Common bug: dhore neoa je function object er ekta safe copy pay -- pay na.
// Aro bug: === diye compare kore obak hoya -- same reference tai true ase.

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

// ---- UTTOR (short answer) ----
// Object/array pathale reference er copy jay, tai duijoni ek-i object share kore.
// Property change baire dekha jay, kintu parameter reassign korle link kete jay.
