/* =============================================================
   08-Strings / 04-transform-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does a login or lookup check fail when the user accidentally types a
// leading or trailing space, and how does trim() fix it?

// ---- EXPLANATION ----
// " admin " and "admin" are two different strings, so === returns false and
// an array lookup like includes() misses the match completely.
// Users paste values and hit the space bar all the time, so raw form input
// is never trustworthy for comparison.
// Trap: the strings LOOK identical when printed, which makes this bug very
// hard to spot — always trim at the boundary, right when input arrives.

// ---- CODE ----
const registeredUsers = ["admin", "priya", "daniel"];
const typedUserName = "  admin  ";

console.log("typed value looks like ->", JSON.stringify(typedUserName));
console.log("raw equality  ->", typedUserName === "admin");
console.log("raw lookup    ->", registeredUsers.includes(typedUserName));

const cleanedUserName = typedUserName.trim();
console.log("cleaned value ->", JSON.stringify(cleanedUserName));
console.log("clean equality->", cleanedUserName === "admin");
console.log("clean lookup  ->", registeredUsers.includes(cleanedUserName));

// ---- OUTPUT ----
// typed value looks like -> "  admin  "
// raw equality  -> false
// raw lookup    -> false
// cleaned value -> "admin"
// clean equality-> true
// clean lookup  -> true

// ---- ANSWER ----
// Stray spaces make " admin " a different string from "admin", breaking
// === and includes(). Trim user input the moment you receive it.
