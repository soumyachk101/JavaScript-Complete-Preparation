/* =============================================================
   08-Strings / 01-string-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// If a string is a primitive value, how can it still have methods like toUpperCase()?

// ---- EXPLANATION ----
// When you call a method, the engine temporarily creates a String wrapper
// object, runs the method on it, then discards that wrapper — this is called
// autoboxing. So the method works, but the original value stays a primitive.
// The trap is that if you try to set a property on a primitive, it's
// immediately lost, because the temporary object it was set on gets
// destroyed right away.

// ---- CODE ----
const plainWord = "soumya";

console.log("typeof plainWord ->", typeof plainWord);
console.log("toUpperCase() ->", plainWord.toUpperCase());
console.log("original is still ->", plainWord);

plainWord.customTag = "hello";
console.log("after setting a property ->", plainWord.customTag);
console.log("typeof is still ->", typeof plainWord);

// ---- OUTPUT ----
// typeof plainWord -> string
// toUpperCase() -> SOUMYA
// original is still -> soumya
// after setting a property -> undefined
// typeof is still -> string

// ---- ANSWER ----
// Autoboxing: the engine creates a temporary wrapper object to run the method, then discards it.
