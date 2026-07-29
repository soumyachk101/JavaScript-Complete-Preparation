/* =============================================================
   05-Loops / 07-array-loop-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// Why is includes() safer than indexOf() !== -1 for checking membership?

// ---- BEKKHA (Bangla) ----
// includes() sorasori true/false dey, tai porte sohoj. Ar ekta asol
// pathokko: indexOf === use kore, kintu NaN === NaN false. Tai NaN khujle
// indexOf always -1 dey, includes thik kaj kore. Object-er khetre dutoi
// reference compare kore, tai duita alada {} kokhono match korbe na.

// ---- CODE ----
const valueList = [10, NaN, 30];

console.log("includes(NaN):", valueList.includes(NaN));
console.log("indexOf(NaN):", valueList.indexOf(NaN));
console.log("includes(30):", valueList.includes(30));

const objectList = [{ itemId: 1 }];
console.log("Notun object includes?", objectList.includes({ itemId: 1 }));
console.log("Same reference includes?", objectList.includes(objectList[0]));

// ---- OUTPUT ----
// includes(NaN): true
// indexOf(NaN): -1
// includes(30): true
// Notun object includes? false
// Same reference includes? true

// ---- UTTOR (short answer) ----
// includes = porishkar boolean ar NaN-safe; object er khetre reference compare hoy.
