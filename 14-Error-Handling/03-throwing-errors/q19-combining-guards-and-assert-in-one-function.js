/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q19
   ============================================================= */

// ---- QUESTION ----
// How do guard clauses and an assert helper work together inside one real
// function, rather than being two competing styles?

// ---- EXPLANATION ----
// Guard clauses at the very top handle the "this argument is completely
// missing or the wrong type" cases with tailored TypeError messages, because
// those need custom wording per field.
// Once presence and type are guaranteed, `assert` is a fast way to enforce the
// remaining business rules that all share the same shape ("condition or
// throw"), without repeating `if (!x) throw new Error(...)` five times.
// The trap: calling assert on a value before its type is guaranteed can crash
// the assert's own condition expression (e.g. reading `.length` on a number).

// ---- CODE ----
function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function bookFlight(passengerName, seatCount) {
  // guard clauses: presence + type, tailored messages
  if (typeof passengerName !== "string") {
    throw new TypeError("bookFlight: passengerName must be a string");
  }
  if (typeof seatCount !== "number") {
    throw new TypeError("bookFlight: seatCount must be a number");
  }

  // assert helper: business rules, uniform shape, safe now that types are known
  assert(passengerName.trim().length > 0, "bookFlight: passengerName cannot be blank");
  assert(Number.isInteger(seatCount), "bookFlight: seatCount must be a whole number");
  assert(seatCount >= 1 && seatCount <= 4, "bookFlight: seatCount must be between 1 and 4");

  return `booked ${seatCount} seat(s) for ${passengerName}`;
}

console.log(bookFlight("Amy", 2));

for (const [name, seats] of [[42, 2], ["  ", 1], ["Ben", 2.5], ["Cara", 9]]) {
  try {
    bookFlight(name, seats);
  } catch (error) {
    console.log(`rejected (${error.constructor.name}):`, error.message);
  }
}

// ---- OUTPUT ----
// booked 2 seat(s) for Amy
// rejected (TypeError): bookFlight: passengerName must be a string
// rejected (Error): bookFlight: passengerName cannot be blank
// rejected (Error): bookFlight: seatCount must be a whole number
// rejected (Error): bookFlight: seatCount must be between 1 and 4

// ---- ANSWER ----
// Use tailored guard clauses first for presence/type, then a shared assert
// helper for the business rules that only make sense once types are safe.
