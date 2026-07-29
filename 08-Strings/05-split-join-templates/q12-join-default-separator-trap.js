/* =============================================================
   08-Strings / 05-split-join-templates / Q12
   ============================================================= */

// ---- QUESTION ----
// What separator does join() use when you pass no argument at all?

// ---- EXPLANATION ----
// Without an argument, join() uses a comma, not an empty string — this is a big trap.
// Many students think join() just concatenates everything, but a comma sneaks in.
// The same thing happens with String(array) or the array's toString().
// If you don't want the comma, you need to explicitly write join("").

// ---- CODE ----
const digitList = ["4", "0", "7"];

console.log("join() default  :", digitList.join());
console.log("join(\"\")      :", digitList.join(""));
console.log("String(array)   :", String(digitList));
console.log("default == comma?:", digitList.join() === digitList.join(","));

// ---- OUTPUT ----
// join() default  : 4,0,7
// join("")      : 407
// String(array)   : 4,0,7
// default == comma?: true

// ---- ANSWER ----
// join()'s default separator is a comma; write join("") if you want no separator.
