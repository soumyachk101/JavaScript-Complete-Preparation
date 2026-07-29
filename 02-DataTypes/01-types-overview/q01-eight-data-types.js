/* =============================================================
   02-DataTypes / 01-types-overview / Q01
   ============================================================= */

// ---- QUESTION ----
// How many data types does JavaScript have, and how are they grouped?

// ---- EXPLANATION ----
// Eight in total. Seven are primitives: string, number, boolean, undefined,
// null, symbol and bigint. Everything else is an object - and arrays,
// functions and dates are all objects underneath.
// The grouping matters because primitives are copied by value while objects
// are shared by reference.

// ---- CODE ----
const textValue = "hello";
const numberValue = 42;
const booleanValue = true;
const undefinedValue = undefined;
const nullValue = null;
const symbolValue = Symbol("id");
const bigIntValue = 9007199254740993n;
const objectValue = { name: "Soumya" };

console.log("string   :", typeof textValue);
console.log("number   :", typeof numberValue);
console.log("boolean  :", typeof booleanValue);
console.log("undefined:", typeof undefinedValue);
console.log("null     :", typeof nullValue, "(known language bug)");
console.log("symbol   :", typeof symbolValue);
console.log("bigint   :", typeof bigIntValue);
console.log("object   :", typeof objectValue);

// ---- OUTPUT ----
// string   : string
// number   : number
// boolean  : boolean
// undefined: undefined
// null     : object (known language bug)
// symbol   : symbol
// bigint   : bigint
// object   : object

// ---- ANSWER ----
// Eight: seven primitives (string, number, boolean, undefined, null, symbol,
// bigint) plus object.
