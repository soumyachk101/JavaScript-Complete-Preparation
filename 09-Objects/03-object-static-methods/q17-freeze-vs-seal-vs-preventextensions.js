/* =============================================================
   09-Objects / 03-object-static-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// How do preventExtensions, seal and freeze compare on a single table?

// ---- BEKKHA (Bangla) ----
// Teen ta level ache, kora theke kora-r dike:
// preventExtensions - notun add bondho, delete ar update chalu.
// seal - notun add ar delete bondho, update chalu.
// freeze - add, delete, update tin-tai bondho.
// Tin-tai shallow, mane sudhu top level-e kaj kore.

// ---- CODE ----
function testLockLevel(labelText, lockedObject) {
  lockedObject.extraField = "add cesta";
  lockedObject.existingField = "update cesta";
  delete lockedObject.deletableField;
  console.log(labelText, "->", lockedObject);
}

testLockLevel("preventExtensions", Object.preventExtensions({ existingField: "old", deletableField: 1 }));
testLockLevel("seal             ", Object.seal({ existingField: "old", deletableField: 1 }));
testLockLevel("freeze           ", Object.freeze({ existingField: "old", deletableField: 1 }));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// preventExtensions < seal < freeze - jto upore toto beshi lock, tin-tai shallow.
