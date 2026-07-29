/* =============================================================
   09-Objects / 08-practice-problems / Q26
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether two objects are deeply equal.

// ---- EXPLANATION ----
// === compares object references, so two separately built objects with the
// same contents are never equal that way.
// A deep check compares the key counts first, then recurses into every key.
// The trap is the JSON.stringify shortcut: it depends on key order, so
// {a:1,b:2} and {b:2,a:1} come out unequal even though they are not.

// ---- CODE ----
function deepEqual(firstValue, secondValue) {
  if (firstValue === secondValue) return true;
  const bothAreObjects =
    typeof firstValue === "object" && firstValue !== null &&
    typeof secondValue === "object" && secondValue !== null;
  if (!bothAreObjects) return false;
  const firstKeys = Object.keys(firstValue);
  const secondKeys = Object.keys(secondValue);
  if (firstKeys.length !== secondKeys.length) return false;
  return firstKeys.every(
    (currentKey) => Object.hasOwn(secondValue, currentKey) && deepEqual(firstValue[currentKey], secondValue[currentKey])
  );
}

const configOne = { theme: { mode: "dark", accent: "blue" }, tags: ["a", "b"] };
const configTwo = { theme: { mode: "dark", accent: "blue" }, tags: ["a", "b"] };
const configThree = { theme: { mode: "light", accent: "blue" }, tags: ["a", "b"] };

console.log("=== comparison =", configOne === configTwo);
console.log("deepEqual same contents =", deepEqual(configOne, configTwo));
console.log("deepEqual different contents =", deepEqual(configOne, configThree));
console.log("JSON trick fails on key order =", JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 }));
console.log("deepEqual handles key order =", deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }));

// ---- OUTPUT ----
// === comparison = false
// deepEqual same contents = true
// deepEqual different contents = false
// JSON trick fails on key order = false
// deepEqual handles key order = true

// ---- ANSWER ----
// Compare key counts then recurse per key; JSON.stringify is not a valid shortcut because it depends on key order.
