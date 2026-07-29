/* =============================================================
   06-Functions / 02-parameters-arguments / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you destructure an object directly in the parameter list, and why is
// it better than many positional parameters?

// ---- EXPLANATION ----
// Writing { userName, userEmail } in the parameter list directly pulls fields
// from the object passed at call time into separate variables.
// Benefit: no need to remember the order, names are visible at the call site,
// and adding a new field doesn't break old calls.
// Common bug 1: misspelling a property name -> silently getting undefined.
// Common bug 2: calling with no argument at all gives "Cannot destructure
// property ... of undefined" TypeError -- so a "= {}" default is needed.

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

// ---- ANSWER ----
// Destructuring an object in a parameter removes the need to remember order and keeps the call site clean.
// But calling with no argument throws a TypeError, so don't forget the "= {}" default.
