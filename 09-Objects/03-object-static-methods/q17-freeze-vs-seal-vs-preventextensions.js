/* =============================================================
   09-Objects / 03-object-static-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// How do preventExtensions, seal and freeze compare on a single table?

// ---- EXPLANATION ----
// There are three levels, from least to most restrictive:
// preventExtensions - blocks adding new properties, delete and update still work.
// seal - blocks adding and deleting, update still works.
// freeze - blocks all three: add, delete, and update.
// All three are shallow, meaning they only affect the top level.

// ---- CODE ----
function testLockLevel(labelText, lockedObject) {
  lockedObject.extraField = "trying to add";
  lockedObject.existingField = "trying to update";
  delete lockedObject.deletableField;
  console.log(labelText, "->", lockedObject);
}

testLockLevel("preventExtensions", Object.preventExtensions({ existingField: "old", deletableField: 1 }));
testLockLevel("seal             ", Object.seal({ existingField: "old", deletableField: 1 }));
testLockLevel("freeze           ", Object.freeze({ existingField: "old", deletableField: 1 }));

// ---- OUTPUT ----
// preventExtensions -> { existingField: 'trying to update' }
// seal              -> { existingField: 'trying to update', deletableField: 1 }
// freeze            -> { existingField: 'old', deletableField: 1 }

// ---- ANSWER ----
// preventExtensions < seal < freeze — the higher up, the more locked down; all three are shallow.
