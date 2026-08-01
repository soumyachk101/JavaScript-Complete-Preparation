/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you provide a default value only when something is `null` or
// `undefined`, without accidentally overriding valid falsy values like `0`
// or `""`?

// ---- EXPLANATION ----
// `??` (nullish coalescing) returns its right-hand side only when the left
// side is `null` or `undefined`. `||` returns its right-hand side for ANY
// falsy left side - `0`, `""`, `false`, `NaN` too. This matters for things
// like a quantity of `0` or an empty string that are legitimate values, not
// "missing" ones. `??` was added specifically to fix this common `||` bug.

// ---- CODE ----
const testValues = [undefined, null, 0, "", false, "given"];

for (const value of testValues) {
  const orResult = value || "default";
  const nullishResult = value ?? "default";
  console.log(
    `value = ${JSON.stringify(value)} -> || : ${JSON.stringify(
      orResult
    )}, ?? : ${JSON.stringify(nullishResult)}`
  );
}

// ---- OUTPUT ----
// value = undefined -> || : "default", ?? : "default"
// value = null -> || : "default", ?? : "default"
// value = 0 -> || : "default", ?? : 0
// value = "" -> || : "default", ?? : ""
// value = false -> || : "default", ?? : false
// value = "given" -> || : "given", ?? : "given"

// ---- ANSWER ----
// `??` only falls back on null/undefined, while `||` falls back on any
// falsy value, so `??` is the correct choice for defaulting real values like 0 or "".
