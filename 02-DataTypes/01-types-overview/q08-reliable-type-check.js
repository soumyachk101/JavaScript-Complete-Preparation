/* =============================================================
   02-DataTypes / 01-types-overview / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you get an exact type name for any value, including arrays, dates
// and null?

// ---- EXPLANATION ----
// Object.prototype.toString.call(value) returns a tag like "[object Array]"
// or "[object Date]" that distinguishes every built-in type, including null.
// It is verbose, so wrap it in a small helper. For everyday code typeof plus
// Array.isArray is enough; reach for this when you need precision.

// ---- CODE ----
function exactType(value) {
  return Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
}

console.log("array :", exactType([1, 2]));
console.log("object:", exactType({ a: 1 }));
console.log("null  :", exactType(null));
console.log("date  :", exactType(new Date(0)));
console.log("regex :", exactType(/abc/));
console.log("number:", exactType(42));
console.log("map   :", exactType(new Map()));

// ---- OUTPUT ----
// array : array
// object: object
// null  : null
// date  : date
// regex : regexp
// number: number
// map   : map

// ---- ANSWER ----
// Object.prototype.toString.call(value) gives an exact tag; slice it into a
// small helper for readable output.
