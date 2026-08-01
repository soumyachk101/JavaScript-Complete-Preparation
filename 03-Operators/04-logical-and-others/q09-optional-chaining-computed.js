/* =============================================================
   03-Operators / 04-logical-and-others / Q09
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining ?.[] work for computed and array access?

// ---- EXPLANATION ----
// "object?.[key]" reads a computed property the same way ?. reads a dot
// property - only if object is not null/undefined - which makes it usable with
// arrays and dynamic keys, where dot notation cannot be used at all.
// A missing array index is simply undefined already, so ?.[] mainly protects
// against the ARRAY ITSELF being null or undefined.
// All three forms - ?. , ?.() , ?.[] - can be mixed freely in one chain, and the
// short-circuit still stops at the very first missing link.

// ---- CODE ----
const settingsByKey = { theme: "dark" };
const missingSettings = null;

console.log("computed (present):", settingsByKey?.["theme"]);
console.log("computed (missing):", missingSettings?.["theme"]);

const scoreList = [10, 20, 30];
const missingScoreList = undefined;
console.log("array index (present):", scoreList?.[1]);
console.log("array index (out of range):", scoreList?.[99]);
console.log("array index (missing array):", missingScoreList?.[1]);

// Mixing all three forms in one chain.
const apiResponse = {
  users: [{ name: "Ada", greet: (word) => `${word}, Ada` }],
};
const emptyApiResponse = {};
console.log("full chain (present):", apiResponse.users?.[0]?.greet?.("Hi"));
console.log("full chain (missing):", emptyApiResponse.users?.[0]?.greet?.("Hi"));

// ---- OUTPUT ----
// computed (present): dark
// computed (missing): undefined
// array index (present): 20
// array index (out of range): undefined
// array index (missing array): undefined
// full chain (present): Hi, Ada
// full chain (missing): undefined

// ---- ANSWER ----
// object?.[key] applies the same null/undefined short-circuit as ?. but works
// with dynamic keys and arrays; all optional chaining forms combine freely.
