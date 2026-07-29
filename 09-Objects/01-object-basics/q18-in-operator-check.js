/* =============================================================
   09-Objects / 01-object-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does the `in` operator check, and does it look at inherited properties?

// ---- EXPLANATION ----
// "key" in obj checks whether the key exists in the object — it gives true
// even if the value is undefined.
// But the trap is: in also looks at the prototype chain. So "toString" in
// obj gives true, even though you never wrote toString yourself.
// To check only the object's own properties, use Object.hasOwn.

// ---- CODE ----
const configOptions = {
  darkMode: true,
  fontSize: undefined,
};

console.log("'darkMode' in ->", "darkMode" in configOptions);
console.log("'fontSize' in (value undefined) ->", "fontSize" in configOptions);
console.log("'missingKey' in ->", "missingKey" in configOptions);
console.log("'toString' in (inherited!) ->", "toString" in configOptions);
console.log("hasOwn toString ->", Object.hasOwn(configOptions, "toString"));

// ---- OUTPUT ----
// 'darkMode' in -> true
// 'fontSize' in (value undefined) -> true
// 'missingKey' in -> false
// 'toString' in (inherited!) -> true
// hasOwn toString -> false

// ---- ANSWER ----
// in checks whether a key exists (true even if undefined), but it also picks up inherited keys.
