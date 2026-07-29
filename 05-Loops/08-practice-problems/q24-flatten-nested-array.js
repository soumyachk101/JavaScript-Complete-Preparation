/* =============================================================
   05-Loops / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Flatten a deeply nested array manually, without using flat().

// ---- BEKKHA (Bangla) ----
// Koto stor nested ta age theke jana jay na, tai simple loop kaj kore na.
// Protita element check koro Array.isArray() diye — array hole nijer
// function ke abar dako (recursion), na hole push koro. Trap:
// typeof [] === "object", tai typeof diye array chena jay na —
// Array.isArray() lagbei.

// ---- CODE ----
function flattenDeep(inputList) {
  const flatResultList = [];
  for (const currentItem of inputList) {
    if (Array.isArray(currentItem)) {
      flatResultList.push(...flattenDeep(currentItem));
    } else {
      flatResultList.push(currentItem);
    }
  }
  return flatResultList;
}

const nestedList = [1, [2, [3, [4, [5]]]], 6];

console.log("Nested:", nestedList);
console.log("Flatten kora:", flattenDeep(nestedList));
console.log("typeof [] dey:", typeof []);
console.log("Array.isArray([]) dey:", Array.isArray([]));

// ---- OUTPUT ----
// Nested: [ 1, [ 2, [ 3, [Array] ] ], 6 ]
// Flatten kora: [ 1, 2, 3, 4, 5, 6 ]
// typeof [] dey: object
// Array.isArray([]) dey: true

// ---- UTTOR (short answer) ----
// Array.isArray() diye check koro ar recursion diye bhitore dhuko; typeof kaj kore na.
