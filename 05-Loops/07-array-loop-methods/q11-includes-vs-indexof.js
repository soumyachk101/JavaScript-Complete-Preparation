/* =============================================================
   05-Loops / 07-array-loop-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// Why is includes() safer than indexOf() !== -1 for checking membership?

// ---- EXPLANATION ----
// includes() returns true/false directly, so it's easier to read. There's
// also a real difference: indexOf uses ===, but NaN === NaN is false. So
// searching for NaN with indexOf always gives -1, while includes works
// correctly. For objects, both compare by reference, so two separate {}
// objects will never match.

// ---- CODE ----
const valueList = [10, NaN, 30];

console.log("includes(NaN):", valueList.includes(NaN));
console.log("indexOf(NaN):", valueList.indexOf(NaN));
console.log("includes(30):", valueList.includes(30));

const objectList = [{ itemId: 1 }];
console.log("includes a new object?", objectList.includes({ itemId: 1 }));
console.log("includes the same reference?", objectList.includes(objectList[0]));

// ---- OUTPUT ----
// includes(NaN): true
// indexOf(NaN): -1
// includes(30): true
// includes a new object? false
// includes the same reference? true

// ---- ANSWER ----
// includes gives a clear boolean and is NaN-safe; for objects it compares by reference.
