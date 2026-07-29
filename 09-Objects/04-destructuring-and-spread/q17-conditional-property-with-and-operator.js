/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you add a property to an object literal only when a condition is true?

// ---- EXPLANATION ----
// Write "...(condition && { key: value })". When the condition is true the tiny
// object is spread in; when it is false, spreading false adds nothing at all.
// Spreading false, null, undefined, 0 or NaN is a legal no-op, which is what makes
// this pattern safe.
// Common trap: spreading a STRING is not a no-op - it spreads the characters as
// numbered keys, so never let the condition side evaluate to a non-empty string.

// ---- CODE ----
const includeEmail = true;
const includePhone = false;

const contactPayload = {
  contactId: 12,
  ...(includeEmail && { emailAddress: "team@example.com" }),
  ...(includePhone && { phoneNumber: "0000000000" }),
};
console.log("contactPayload:", contactPayload);
console.log("has phoneNumber key?", "phoneNumber" in contactPayload);

// Spreading falsy values simply contributes nothing.
console.log("spread of falsy values:", { ...false, ...null, ...undefined, ...0 });

// A string on the right side is the trap.
const brokenPayload = { contactId: 12, ...(includeEmail && "hi") };
console.log("string spread produces:", brokenPayload);

// ---- OUTPUT ----
// contactPayload: { contactId: 12, emailAddress: 'team@example.com' }
// has phoneNumber key? false
// spread of falsy values: {}
// string spread produces: { '0': 'h', '1': 'i', contactId: 12 }

// ---- ANSWER ----
// Use "...(condition && { key: value })" - false spreads to nothing, but keep a
// string off the right side because its characters become numbered keys.
