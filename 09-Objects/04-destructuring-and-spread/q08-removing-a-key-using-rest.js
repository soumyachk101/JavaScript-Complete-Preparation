/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you build a copy of an object with one key removed, without mutating it?

// ---- EXPLANATION ----
// Destructure the unwanted key into a throwaway variable and collect everything
// else with rest - the rest object is the copy without that key.
// This is the immutable alternative to "delete objectName.key", which mutates.
// A computed key "[variableName]: removed" lets you drop a key chosen at runtime.
// Common trap: the throwaway variable still exists and linters flag it as unused;
// name it clearly (removedPassword) instead of trying to skip it.

// ---- CODE ----
const userAccount = {
  accountId: 7,
  fullName: "Ritika Sen",
  emailAddress: "ritika@example.com",
  passwordHash: "8f3a91cc",
};

const { passwordHash: removedPasswordHash, ...safeAccount } = userAccount;
console.log("safeAccount:", safeAccount);
console.log("removed value length:", removedPasswordHash.length);
console.log("original still has passwordHash:", "passwordHash" in userAccount);

// Removing a key decided at runtime, using a computed key.
const keyToRemove = "emailAddress";
const { [keyToRemove]: removedValue, ...withoutEmail } = safeAccount;
console.log("removed key:", keyToRemove, "->", removedValue);
console.log("withoutEmail:", withoutEmail);

// ---- OUTPUT ----
// safeAccount: {
//   accountId: 7,
//   fullName: 'Ritika Sen',
//   emailAddress: 'ritika@example.com'
// }
// removed value length: 8
// original still has passwordHash: true
// removed key: emailAddress -> ritika@example.com
// withoutEmail: { accountId: 7, fullName: 'Ritika Sen' }

// ---- ANSWER ----
// Pull the key out into a throwaway variable and keep "...rest" as the cleaned
// copy; use a computed key when the key name is only known at runtime.
