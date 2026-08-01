/* =============================================================
   14-Error-Handling / 05-custom-errors / Q02
   ============================================================= */

// ---- QUESTION ----
// Why must a custom error constructor call super(message), and what breaks if
// you call super() with no argument?

// ---- EXPLANATION ----
// In a subclass you cannot touch `this` until super() has run, so super() is
// mandatory. Passing the message through is what actually sets error.message.
// If you call bare super(), the Error constructor sets message to the empty
// string, and your text is lost even though the throw looked correct.
// The trap: the object still works, so the bug only shows up later in a log
// line that reads "TimeoutError: " with nothing after the colon.

// ---- CODE ----
class ForgetfulError extends Error {
  constructor(message) {
    super(); // message never handed to Error
    this.name = "ForgetfulError";
    this.originalText = message;
  }
}

class CorrectError extends Error {
  constructor(message) {
    super(message); // message reaches Error and lands on this.message
    this.name = "CorrectError";
  }
}

const forgetful = new ForgetfulError("database is unreachable");
const correct = new CorrectError("database is unreachable");

console.log("forgetful message empty?", forgetful.message === "");
console.log("forgetful message      :", JSON.stringify(forgetful.message));
console.log("forgetful kept a copy  :", forgetful.originalText);
console.log("correct message        :", correct.message);
console.log("forgetful as text      :", String(forgetful));
console.log("correct as text        :", String(correct));

// ---- OUTPUT ----
// forgetful message empty? true
// forgetful message      : ""
// forgetful kept a copy  : database is unreachable
// correct message        : database is unreachable
// forgetful as text      : ForgetfulError
// correct as text        : CorrectError: database is unreachable

// ---- ANSWER ----
// super() is required before using `this`, and only super(message) copies your
// text into error.message; bare super() leaves message as an empty string.
