/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q03
   ============================================================= */

// ---- QUESTION ----
// JavaScript lets you throw any value, so why is throwing a plain string a bad
// idea?

// ---- EXPLANATION ----
// A thrown string is just a string. It has no name, no message property and no
// stack, so nothing can tell you where the failure came from.
// It also fails instanceof Error, which breaks the very common catch pattern
// "if (error instanceof Error) ... else something is badly wrong".
// The trap is that the code still "works" until someone tries to log
// error.message and gets undefined in the log file.

// ---- CODE ----
function chargeCardWithStringThrow(amountInCents) {
  if (amountInCents <= 0) {
    throw "amount must be positive";
  }
  return amountInCents;
}

try {
  chargeCardWithStringThrow(-5);
} catch (thrownValue) {
  console.log("thrown with a string:");
  console.log("  typeof            :", typeof thrownValue);
  console.log("  value             :", thrownValue);
  console.log("  instanceof Error? :", thrownValue instanceof Error);
  console.log("  .name             :", thrownValue.name);
  console.log("  .message          :", thrownValue.message);
  console.log("  typeof .stack     :", typeof thrownValue.stack);
}

function chargeCardProperly(amountInCents) {
  if (amountInCents <= 0) {
    throw new Error("amount must be positive, received " + amountInCents);
  }
  return amountInCents;
}

try {
  chargeCardProperly(-5);
} catch (error) {
  console.log("thrown with an Error:");
  console.log("  typeof            :", typeof error);
  console.log("  instanceof Error? :", error instanceof Error);
  console.log("  .name             :", error.name);
  console.log("  .message          :", error.message);
  console.log("  typeof .stack     :", typeof error.stack);
}

// ---- OUTPUT ----
// FILL

// ---- ANSWER ----
// A thrown string carries no name, no message and no stack and fails
// instanceof Error, so always throw a real Error object instead.
