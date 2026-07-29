/* =============================================================
   08-Strings / 01-string-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// Why does calling .toString() on null or undefined throw, while String(null) works fine?

// ---- EXPLANATION ----
// null and undefined have no wrapper object, so no method can be called on
// them at all — it throws a TypeError immediately.
// The String() function has a special check built in, so it returns the
// text "null" or "undefined" instead.
// The trap is that a value coming from an API might be undefined, and
// calling .toString() on it crashes the app; use String() or a template
// literal instead.

// ---- CODE ----
const missingValue = null;
const notSetValue = undefined;

console.log("String(null) ->", String(missingValue));
console.log("String(undefined) ->", String(notSetValue));
console.log("template null ->", `${missingValue}`);

try {
  console.log(missingValue.toString());
} catch (nullError) {
  console.log("null.toString() ->", nullError.message);
}

try {
  console.log(notSetValue.toString());
} catch (undefinedError) {
  console.log("undefined.toString() ->", undefinedError.message);
}

// ---- OUTPUT ----
// String(null) -> null
// String(undefined) -> undefined
// template null -> null
// null.toString() -> Cannot read properties of null (reading 'toString')
// undefined.toString() -> Cannot read properties of undefined (reading 'toString')

// ---- ANSWER ----
// null/undefined have no methods so they throw; String() safely returns text for them.
