/* =============================================================
   07-Arrays / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Predict what both arrays print at the end:
//   const original = [1, 2, 3];
//   const backup = original;
//   backup.push(4);
//   console.log(original, backup);
// Did `backup` protect the original?

// ---- EXPLANATION ----
// An array variable does not hold the array, it holds a reference to it.
// `const backup = original` copies the reference, not the contents, so both names
// point at the same single array in memory. Pushing through one name is visible
// through the other, and original === backup is true.
// A spread copy `[...original]` allocates a genuinely new array, so the two are
// independent - but only one level deep.
// Trap: a spread copy of an array of objects still shares the inner objects.
// For a fully independent copy of nested data use structuredClone().

// ---- CODE ----
const original = [1, 2, 3];
const backup = original;

backup.push(4);
console.log("Step 1 - original ->", original);
console.log("Step 2 - backup ->", backup);
console.log("Step 3 - same array in memory? ->", original === backup);

// A real copy with spread:
const spreadCopy = [...original];
spreadCopy.push(99);
console.log("Step 4 - after pushing to the spread copy, original ->", original);
console.log("Step 5 - spreadCopy ->", spreadCopy);
console.log("Step 6 - same array in memory? ->", original === spreadCopy);

// The shallow limit: spread copies the references inside, not the objects.
const userList = [{ name: "Riya", city: "Delhi" }];
const shallowCopy = [...userList];
shallowCopy[0].city = "Mumbai";
console.log("Step 7 - shallow copy edited the shared object, userList ->", userList);
console.log("Step 8 - same inner object? ->", userList[0] === shallowCopy[0]);

// structuredClone goes all the way down:
const deepSource = [{ name: "Arjun", tags: ["admin"] }];
const deepCopy = structuredClone(deepSource);
deepCopy[0].tags.push("editor");
console.log("Step 9 - deep source untouched ->", JSON.stringify(deepSource));
console.log("Step 10 - deep copy changed ->", JSON.stringify(deepCopy));

// ---- OUTPUT ----
// Step 1 - original -> [ 1, 2, 3, 4 ]
// Step 2 - backup -> [ 1, 2, 3, 4 ]
// Step 3 - same array in memory? -> true
// Step 4 - after pushing to the spread copy, original -> [ 1, 2, 3, 4 ]
// Step 5 - spreadCopy -> [ 1, 2, 3, 4, 99 ]
// Step 6 - same array in memory? -> false
// Step 7 - shallow copy edited the shared object, userList -> [ { name: 'Riya', city: 'Mumbai' } ]
// Step 8 - same inner object? -> true
// Step 9 - deep source untouched -> [{"name":"Arjun","tags":["admin"]}]
// Step 10 - deep copy changed -> [{"name":"Arjun","tags":["admin","editor"]}]

// ---- ANSWER ----
// Both print [ 1, 2, 3, 4 ] - assignment copies the reference, not the array.
// Use [...arr] for a shallow copy, structuredClone(arr) when the data is nested.
