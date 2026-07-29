/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q08
   ============================================================= */

// ---- QUESTION ----
// If a const holds an object, why can you still change the object's properties?

// ---- BEKKHA (Bangla) ----
// const NAAM ar REFERENCE-er jora lock kore, object-er bhitor-ta noy.
// Variable-e object-er thikana (reference) thake -- sei thikana badlano jabe na,
// kintu oi thikanay giye bhitorer property badlano purota legal.
// Ei jaygay-i sob theke beshi confusion hoy: "const mane to change howa uchit na!"
// -- na, const mane REASSIGN kora jabe na.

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

// ---- UTTOR (short answer) ----
// const reference-take lock kore, object-er bhitor noy -- tai property
// badlano jay kintu reassign kora jay na.
