/* =============================================================
   14-Error-Handling / 01-error-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What is error.message, and what does it hold when you pass nothing?

// ---- EXPLANATION ----
// error.message is the human readable text you pass to the constructor. If you
// pass nothing it becomes an empty string, not undefined, so string operations
// on it are still safe. Whatever you pass is coerced to a string, so passing an
// object gives you a useless "[object Object]". The trap is writing vague
// messages; a message should say what failed and with which value.

// ---- CODE ----
const describedError = new Error("price must be positive, received -5");
const emptyError = new Error();
const objectMessageError = new Error({ reason: "bad input" });

console.log("described:", describedError.message);
console.log("empty message is empty string?", emptyError.message === "");
console.log("length of empty message:", emptyError.message.length);
console.log("object coerced to:", objectMessageError.message);
console.log("number coerced to:", new Error(404).message);

// ---- OUTPUT ----
// described: price must be positive, received -5
// empty message is empty string? true
// length of empty message: 0
// object coerced to: [object Object]
// number coerced to: 404

// ---- ANSWER ----
// error.message is the text you passed in, coerced to a string, and it defaults
// to an empty string rather than undefined.
