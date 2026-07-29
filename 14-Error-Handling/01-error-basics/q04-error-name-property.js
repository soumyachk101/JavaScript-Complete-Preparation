/* =============================================================
   14-Error-Handling / 01-error-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// What is error.name and where does its value come from?

// ---- EXPLANATION ----
// error.name is a plain string describing the kind of error. It is inherited
// from the constructor's prototype, so a plain Error reports "Error" and a
// TypeError reports "TypeError". Because it is an ordinary property you can
// overwrite it on a single instance. The trap is that changing name does not
// change what the object actually is - instanceof still sees the real class.

// ---- CODE ----
const genericError = new Error("something went wrong");
const typeMistake = new TypeError("expected a function");

console.log("generic name:", genericError.name);
console.log("type name   :", typeMistake.name);

const renamedError = new Error("disk is full");
renamedError.name = "StorageError";
console.log("renamed name:", renamedError.name);
console.log("still a plain Error?", renamedError.constructor === Error);
console.log("name lives on the prototype?", "name" in Object.getPrototypeOf(genericError));

// ---- OUTPUT ----
// generic name: Error
// type name   : TypeError
// renamed name: StorageError
// still a plain Error? true
// name lives on the prototype? true

// ---- ANSWER ----
// error.name is an inherited string naming the error kind; you can overwrite it
// per instance, but that does not change the object's real class.
