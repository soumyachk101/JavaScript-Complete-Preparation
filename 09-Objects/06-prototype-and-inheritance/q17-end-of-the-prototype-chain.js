/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q17
   ============================================================= */

// ---- QUESTION ----
// Where does the prototype chain end, and how can it be walked in a loop?

// ---- EXPLANATION ----
// The chain always terminates: the last object is normally Object.prototype, and
// its own prototype is null, which is the stop signal.
// A simple while loop calling Object.getPrototypeOf until it returns null visits
// every level, which is exactly what a property lookup does internally.
// Common trap: assuming the chain is infinite or circular — the language forbids
// cycles, so setting an object as its own ancestor throws a TypeError.

// ---- CODE ----
class StorageBase {}
class FileStorage extends StorageBase {}

const fileStore = new FileStorage();
let currentLevel = Object.getPrototypeOf(fileStore);
let levelNumber = 1;

while (currentLevel !== null) {
  const levelName = currentLevel.constructor ? currentLevel.constructor.name : "no constructor";
  console.log("level " + levelNumber + ":", levelName);
  currentLevel = Object.getPrototypeOf(currentLevel);
  levelNumber++;
}
console.log("chain ended at null after levels:", levelNumber - 1);

const cyclicCandidate = {};
try {
  Object.setPrototypeOf(cyclicCandidate, cyclicCandidate);
} catch (cycleError) {
  console.log("caught cycle attempt:", cycleError.message);
}

// ---- OUTPUT ----
// level 1: FileStorage
// level 2: StorageBase
// level 3: Object
// chain ended at null after levels: 3
// caught cycle attempt: Cyclic __proto__ value

// ---- ANSWER ----
// It ends at null, usually one step past Object.prototype, and it can be walked with
// a while loop over Object.getPrototypeOf.
