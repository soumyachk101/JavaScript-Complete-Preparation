/* =============================================================
   08-Strings / 01-string-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// How does .at(-1) help compared to using bracket access with a negative index?

// ---- EXPLANATION ----
// Bracket access doesn't work with negative indexes, because [-1] is
// looked up as a property name, and since it's not found, it gives undefined.
// The .at() method understands negative indexes, where -1 means the last character.
// So you no longer need to write length - 1 to get the last character.
// The trap is old code using [-1] and getting confused by the undefined result.

// ---- CODE ----
const cityName = "Kolkata";

console.log("cityName ->", cityName);
console.log("bracket [-1] ->", cityName[-1]);
console.log("at(-1) ->", cityName.at(-1));
console.log("at(-2) ->", cityName.at(-2));
console.log("at(0) ->", cityName.at(0));
console.log("old-style last char ->", cityName[cityName.length - 1]);
console.log("at(100) ->", cityName.at(100));

// ---- OUTPUT ----
// cityName -> Kolkata
// bracket [-1] -> undefined
// at(-1) -> a
// at(-2) -> t
// at(0) -> K
// old-style last char -> a
// at(100) -> undefined

// ---- ANSWER ----
// [-1] gives undefined, but .at(-1) gives the last character.
