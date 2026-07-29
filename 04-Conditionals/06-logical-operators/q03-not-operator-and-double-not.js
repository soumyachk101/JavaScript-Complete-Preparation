/* =============================================================
   04-Conditionals / 06-logical-operators / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the NOT operator `!` do, and why do people write a double negation
// `!!` in front of a value?

// ---- BEKKHA (Bangla) ----
// ! value-take ulto kore dey ar sob somoy ekta boolean return kore.
// ! bhitor-e age truthy / falsy check hoy, tarpor ulto hoy.
// !! mane dubar ulto -> original truthiness, kintu ekhon pakka boolean.
// !!value ar Boolean(value) ek-i kaj kore, !! sudhu choto likhon.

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
// TO_FILL

// ---- UTTOR (short answer) ----
// ! ulto boolean dey, !! same truthiness rakhe kintu type boolean banay.
// !!value === Boolean(value).
