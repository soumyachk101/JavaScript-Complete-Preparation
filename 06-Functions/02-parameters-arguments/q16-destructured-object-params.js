/* =============================================================
   06-Functions / 02-parameters-arguments / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you destructure an object directly in the parameter list, and why is
// it better than many positional parameters?

// ---- BEKKHA (Bangla) ----
// Parameter list e { userName, userEmail } likhle function call er somoy pathano
// object theke sorasori field gulo alada variable hoye jay.
// Sujog: order mone rakhte hoy na, call site e naam gulo dekha jay, ar notun field
// add korte purono call gulo bhange na.
// Common bug 1: property name spelling bhul -> chup chap undefined pao.
// Common bug 2: kono argument na diye call korle "Cannot destructure property ...
// of undefined" TypeError ase -- tai = {} default deoa dorkar.

// ---- CODE ----
// Positional version -> hard to read at the call site
function createUserPositional(userName, userEmail, isAdmin) {
  console.log("positional ->", userName, userEmail, isAdmin);
}
createUserPositional("Soumya", "soumya@mail.com", true);

// Destructured object version -> self documenting
function createUser({ userName, userEmail, isAdmin }) {
  console.log("destructured -> userName:", userName, "| userEmail:", userEmail, "| isAdmin:", isAdmin);
}
createUser({ userEmail: "soumya@mail.com", isAdmin: true, userName: "Soumya" });

// Missing / misspelled property -> silent undefined, no error
createUser({ userName: "Rahul", userEmial: "typo@mail.com" });

// Calling with no argument at all -> TypeError
function createUserNoDefault({ userName }) {
  return userName;
}
try {
  createUserNoDefault();
} catch (error) {
  console.log("Caught error:", error.message);
}

// Fix -> give the whole parameter a default object
function createUserSafe({ userName = "Guest" } = {}) {
  console.log("safe -> userName:", userName);
}
createUserSafe();
createUserSafe({ userName: "Anita" });

// Renaming while destructuring
function printProduct({ productName: displayTitle, unitPrice: priceInRupees }) {
  console.log("displayTitle:", displayTitle, "| priceInRupees:", priceInRupees);
}
printProduct({ productName: "Laptop", unitPrice: 75000 });

// ---- OUTPUT ----
// positional -> Soumya soumya@mail.com true
// destructured -> userName: Soumya | userEmail: soumya@mail.com | isAdmin: true
// destructured -> userName: Rahul | userEmail: undefined | isAdmin: undefined
// Caught error: Cannot destructure property 'userName' of 'undefined' as it is undefined.
// safe -> userName: Guest
// safe -> userName: Anita
// displayTitle: Laptop | priceInRupees: 75000

// ---- UTTOR (short answer) ----
// Parameter e object destructure korle order mone rakhte hoy na ar call site poriskar hoy.
// Kintu argument na dile TypeError ase, tai "= {}" default dite bhulbe na.
