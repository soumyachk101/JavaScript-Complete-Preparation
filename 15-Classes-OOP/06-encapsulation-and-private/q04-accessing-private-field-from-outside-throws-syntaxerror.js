/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q04
   ============================================================= */

// ---- QUESTION ----
// What actually happens if code tries to write instance.#field from outside
// the class?

// ---- EXPLANATION ----
// Private field access is checked at parse time, not at runtime -> writing
// `something.#field` anywhere the # was never declared is a SyntaxError, the
// whole file fails to even parse.
// That is stricter than a normal runtime TypeError: you cannot even wrap the
// attempt in try/catch, because the file never becomes valid JavaScript in
// the first place.
// This demo builds and runs the offending code as a separate string through
// eval(), specifically so this file itself stays parseable and the error can
// be caught and shown safely.

// ---- CODE ----
class Wallet {
  #balance = 0;
}

const wallet = new Wallet();

try {
  // eslint-disable-next-line no-eval
  eval("wallet.#balance");
} catch (error) {
  console.log("caught:", error.constructor.name);
  console.log("message mentions the private name is unknown here:", error.message.includes("#balance"));
}

// ---- OUTPUT ----
// caught: SyntaxError
// message mentions the private name is unknown here: true

// ---- ANSWER ----
// Referencing an undeclared #field from outside the class is a SyntaxError at
// parse time, not a normal runtime error.
