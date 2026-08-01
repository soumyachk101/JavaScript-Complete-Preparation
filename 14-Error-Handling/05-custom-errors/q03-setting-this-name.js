/* =============================================================
   14-Error-Handling / 05-custom-errors / Q03
   ============================================================= */

// ---- QUESTION ----
// What is error.name if you forget to set it in a custom error class, and what
// changes once you set it explicitly?

// ---- EXPLANATION ----
// name is not derived from the class. It is a plain property on
// Error.prototype whose value is the string "Error", so a subclass that never
// assigns this.name reports "Error" no matter what the class is called.
// name is what String(error) prints and what the first line of the stack shows,
// so an unset name makes logs useless for telling error types apart.
// Setting this.name = "TimeoutError" in the constructor fixes all of it at once.

// ---- CODE ----
class UnnamedTimeoutError extends Error {
  constructor(message) {
    super(message);
  }
}

class NamedTimeoutError extends Error {
  constructor(message) {
    super(message);
    this.name = "NamedTimeoutError";
  }
}

const unnamed = new UnnamedTimeoutError("waited too long");
const named = new NamedTimeoutError("waited too long");

console.log("unnamed .name        :", unnamed.name);
console.log("named .name          :", named.name);
console.log("unnamed constructor  :", unnamed.constructor.name);
console.log("unnamed as text      :", String(unnamed));
console.log("named as text        :", String(named));
console.log("unnamed stack line 1 :", unnamed.stack.split("\n")[0]);
console.log("named stack line 1   :", named.stack.split("\n")[0]);
console.log("name is own property?", Object.hasOwn(named, "name"), Object.hasOwn(unnamed, "name"));

// ---- OUTPUT ----
// unnamed .name        : Error
// named .name          : NamedTimeoutError
// unnamed constructor  : UnnamedTimeoutError
// unnamed as text      : Error: waited too long
// named as text        : NamedTimeoutError: waited too long
// unnamed stack line 1 : Error: waited too long
// named stack line 1   : NamedTimeoutError: waited too long
// name is own property? true false

// ---- ANSWER ----
// Without this.name the subclass inherits "Error" from Error.prototype; setting
// this.name explicitly fixes String(error) and the first line of the stack.
