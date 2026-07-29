/* =============================================================
   08-Strings / 01-string-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// Why does calling .toString() on null or undefined throw, while String(null) works fine?

// ---- BEKKHA (Bangla) ----
// null ar undefined-er kono wrapper object nei, tai tader upor kono
// method-i call kora jay na, sathe sathe TypeError ashe.
// String() function er bhitore alada check ache, tai seta "null" ba
// "undefined" text return kore.
// Trap holo: API theme asha value undefined hote pare, tar upor
// .toString() korle app crash kore; tai String() ba template use koro.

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

// ---- UTTOR (short answer) ----
// null/undefined-er method nei tai throw kore; String() safe bhabe text dey.
