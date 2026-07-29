/* =============================================================
   14-Error-Handling / 01-error-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is an error in JavaScript, and what does creating one actually give you?

// ---- EXPLANATION ----
// An error is a normal object built from the Error constructor. Creating one
// with new Error("...") does not stop anything by itself - it just makes an
// object that describes a problem. Only throw makes it interrupt the program.
// The object carries a name, a message and a stack, which is why an Error is
// far more useful than a bare string. The common trap is believing that
// new Error() already throws; it does not.

// ---- CODE ----
const missingUserError = new Error("user 42 was not found");

console.log("is it an object?", typeof missingUserError);
console.log("name   :", missingUserError.name);
console.log("message:", missingUserError.message);
console.log("has a stack?", typeof missingUserError.stack === "string");
console.log("built by:", missingUserError.constructor.name);
console.log("program still running - creating an error throws nothing");

// ---- OUTPUT ----
// is it an object? object
// name   : Error
// message: user 42 was not found
// has a stack? true
// built by: Error
// program still running - creating an error throws nothing

// ---- ANSWER ----
// An error is just an object describing a problem, carrying name, message and
// stack; it only interrupts the program when you throw it.
