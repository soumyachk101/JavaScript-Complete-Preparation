/* =============================================================
   03-Operators / 04-logical-and-others / Q01
   ============================================================= */

// ---- QUESTION ----
// What do && and || actually return?

// ---- EXPLANATION ----
// They do NOT return true or false - they return one of the two OPERANDS.
// || returns the first truthy operand, or the last one if none is truthy.
// && returns the first falsy operand, or the last one if none is falsy.
// That is why "userName || 'guest'" yields a string rather than a boolean, and
// why the result of && can be an object, a number or undefined.
// Wrap with Boolean() or !! when you genuinely need a boolean.

// ---- CODE ----
console.log('"a" || "b"       :', "a" || "b");
console.log('"" || "fallback" :', "" || "fallback");
console.log("0 || null        :", 0 || null);
console.log("null || 0        :", null || 0);

console.log('"a" && "b"       :', "a" && "b");
console.log('"" && "b"        :', JSON.stringify("" && "b"));
console.log("1 && 0 && 3      :", 1 && 0 && 3);
console.log("1 && 2 && 3      :", 1 && 2 && 3);

// The returned type is whatever the operand was.
const orResult = 0 || "default";
console.log("type of result   :", typeof orResult);

// Forcing a real boolean.
const currentUserName = "";
console.log("raw   :", JSON.stringify(currentUserName || "guest"));
console.log("bool  :", Boolean(currentUserName || "guest"));
console.log("bang  :", !!currentUserName);

// ---- OUTPUT ----
// "a" || "b"       : a
// "" || "fallback" : fallback
// 0 || null        : null
// null || 0        : 0
// "a" && "b"       : b
// "" && "b"        : ""
// 1 && 0 && 3      : 0
// 1 && 2 && 3      : 3
// type of result   : string
// raw   : "guest"
// bool  : true
// bang  : false

// ---- ANSWER ----
// || returns the first truthy operand and && the first falsy one - the operands
// themselves, not booleans.
