/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q01
   ============================================================= */

// ---- QUESTION ----
// What is object destructuring and how does it differ from dot access?

// ---- EXPLANATION ----
// Destructuring pulls values out of an object into standalone variables in one
// statement, matching by KEY NAME (not by position like arrays).
// It is only a shorter way of writing several dot-access lines - the original
// object is never modified.
// Common trap: the variable name must match the key exactly. Ask for a key that
// does not exist and you get undefined instead of an error, so a typo fails silently.

// ---- CODE ----
const userProfile = { userName: "Aarav", userAge: 28, userCity: "Pune" };

// The long way.
const cityByDotAccess = userProfile.userCity;
console.log("dot access gives:", cityByDotAccess);

// The destructuring way - order inside the braces does not matter.
const { userCity, userName } = userProfile;
console.log("destructured userName:", userName);
console.log("destructured userCity:", userCity);

// A key that does not exist -> undefined, no error thrown.
const { userCountry } = userProfile;
console.log("missing key gives:", userCountry);

// The source object is untouched.
console.log("source object still:", userProfile);

// ---- OUTPUT ----
// dot access gives: Pune
// destructured userName: Aarav
// destructured userCity: Pune
// missing key gives: undefined
// source object still: { userName: 'Aarav', userAge: 28, userCity: 'Pune' }

// ---- ANSWER ----
// Destructuring copies values out by key name into new variables; it is
// shorthand for dot access and leaves the original object unchanged.
