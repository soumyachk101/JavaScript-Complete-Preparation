/* =============================================================
   04-Conditionals / 06-logical-operators / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the NOT operator `!` do, and why do people write a double negation
// `!!` in front of a value?

// ---- EXPLANATION ----
// `!` flips a value and always returns a boolean.
// Inside `!`, truthy/falsy is checked first, then flipped.
// `!!` means flipped twice -> the original truthiness, but now a real boolean.
// `!!value` and `Boolean(value)` do exactly the same thing, `!!` is just shorter to write.

// ---- CODE ----
console.log("!true  =", !true);
console.log("!false =", !false);

const isLoggedIn = false;
console.log("isLoggedIn =", isLoggedIn, "| !isLoggedIn =", !isLoggedIn);

const userName = "";
console.log("userName is an empty string");
console.log("!userName  =", !userName);
console.log("!!userName =", !!userName, "| typeof =", typeof !!userName);

const itemCount = 7;
console.log("itemCount =", itemCount);
console.log("!!itemCount       =", !!itemCount);
console.log("Boolean(itemCount) =", Boolean(itemCount));

// ---- OUTPUT ----
// !true  = false
// !false = true
// isLoggedIn = false | !isLoggedIn = true
// userName is an empty string
// !userName  = true
// !!userName = false | typeof = boolean
// itemCount = 7
// !!itemCount       = true
// Boolean(itemCount) = true

// ---- ANSWER ----
// ! gives the flipped boolean, !! keeps the same truthiness but forces the boolean type.
// !!value === Boolean(value).
