/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q08
   ============================================================= */

// ---- QUESTION ----
// If a const holds an object, why can you still change the object's properties?

// ---- EXPLANATION ----
// const locks the pairing of NAME and REFERENCE, not the inside of the
// object. The variable holds the object's address (reference) -- that
// address can't be changed, but going to that address and changing the
// properties inside is completely legal.
// This is where most confusion happens: "const means nothing should be
// able to change!" -- no, const means it can't be REASSIGNED.

// ---- CODE ----
const currentUser = { userName: "Soumya", isLoggedIn: false };
console.log("Start:", currentUser);

currentUser.isLoggedIn = true;
console.log("Changed a property:", currentUser);

currentUser.lastLoginCity = "Kolkata";
console.log("Added a property:", currentUser);

delete currentUser.isLoggedIn;
console.log("Deleted a property:", currentUser);

try {
  currentUser = { userName: "Someone Else" };
} catch (thrownError) {
  console.log("But reassigning the whole object threw:", thrownError.name);
}

// ---- OUTPUT ----
// Start: { userName: 'Soumya', isLoggedIn: false }
// Changed a property: { userName: 'Soumya', isLoggedIn: true }
// Added a property: { userName: 'Soumya', isLoggedIn: true, lastLoginCity: 'Kolkata' }
// Deleted a property: { userName: 'Soumya', lastLoginCity: 'Kolkata' }
// But reassigning the whole object threw: TypeError

// ---- ANSWER ----
// const locks the reference, not the inside of the object -- properties
// can be changed but the object itself can't be reassigned.
