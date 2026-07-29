/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you stop an invalid object from ever being created?

// ---- EXPLANATION ----
// Throwing inside the constructor aborts the whole new expression, so no broken
// instance escapes into the rest of the program.
// The caller finds out immediately, at the point of the mistake, instead of ten
// functions later.
// The trap is throwing a bare string -> throw a real Error so the message and the
// type are both usable.

// ---- CODE ----
class BankTransfer {
  constructor(amountInRupees, receiverName) {
    if (typeof amountInRupees !== "number" || Number.isNaN(amountInRupees)) {
      throw new TypeError("amount must be a number");
    }
    if (amountInRupees <= 0) {
      throw new RangeError("amount must be greater than zero");
    }
    this.amountInRupees = amountInRupees;
    this.receiverName = receiverName;
  }
}

const validTransfer = new BankTransfer(2500, "Riya");
console.log("valid transfer:", validTransfer.amountInRupees, "to", validTransfer.receiverName);

try {
  const wrongTypeTransfer = new BankTransfer("2500", "Riya");
  console.log("never reached:", wrongTypeTransfer);
} catch (validationError) {
  console.log("rejected:", validationError.constructor.name, "-", validationError.message);
}

try {
  const negativeTransfer = new BankTransfer(-40, "Riya");
  console.log("never reached:", negativeTransfer);
} catch (validationError) {
  console.log("rejected:", validationError.constructor.name, "-", validationError.message);
}

// ---- OUTPUT ----
// valid transfer: 2500 to Riya
// rejected: TypeError - amount must be a number
// rejected: RangeError - amount must be greater than zero

// ---- ANSWER ----
// Throwing in the constructor cancels the new expression, so an invalid instance
// is never handed back.
