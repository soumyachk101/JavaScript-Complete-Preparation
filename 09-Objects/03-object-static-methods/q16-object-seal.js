/* =============================================================
   09-Objects / 03-object-static-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// What does Object.seal() allow that Object.freeze() does not?

// ---- EXPLANATION ----
// Sealing locks the list of keys — no new ones can be added, and existing
// ones can't be deleted.
// But you can still change the VALUE of the keys that already exist.
// So shape is fixed, but data is changeable. Sealing is useful when you
// want to keep the object's structure intact but still need to update values.

// ---- CODE ----
const sealedUser = Object.seal({
  userName: "soumya",
  loginCount: 0,
});

sealedUser.loginCount = 5;
sealedUser.newField = "won't get added";
delete sealedUser.userName;

console.log("after seal =", sealedUser);
console.log("isSealed =", Object.isSealed(sealedUser));
console.log("isFrozen =", Object.isFrozen(sealedUser));

// ---- OUTPUT ----
// after seal = { userName: 'soumya', loginCount: 5 }
// isSealed = true
// isFrozen = false

// ---- ANSWER ----
// seal blocks adding/deleting but lets you change existing values.
