/* =============================================================
   08-Strings / 02-search-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// What happens when match() finds nothing, and how do you handle it safely?

// ---- EXPLANATION ----
// When there's no match, match() doesn't return an empty array — it returns null.
// Accessing [0] or .length on null throws a TypeError, crashing the program.
// The trap: a lot of code directly writes result.length — this bug breaks in production.
// Safe way: provide a fallback with || [], or use optional chaining ?.

// ---- CODE ----
const cityLine = "Dhaka is busy today";
const digitMatch = cityLine.match(/[0-9]+/);

console.log("line ->", cityLine);
console.log("raw result ->", digitMatch);

try {
  console.log("unsafe access ->", digitMatch[0]);
} catch (matchError) {
  console.log("error caught ->", matchError.message);
}

const safeMatches = cityLine.match(/[0-9]+/g) || [];
console.log("safe array ->", safeMatches);
console.log("safe length ->", safeMatches.length);
console.log("optional chaining ->", digitMatch?.[0]);

// ---- OUTPUT ----
// line -> Dhaka is busy today
// raw result -> null
// error caught -> Cannot read properties of null (reading '0')
// safe array -> []
// safe length -> 0
// optional chaining -> undefined

// ---- ANSWER ----
// When there's no match, null is returned; without a || [] or ?. guard you'll get a TypeError.
