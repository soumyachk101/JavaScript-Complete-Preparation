/* =============================================================
   09-Objects / 01-object-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What data types can an object key actually be?

// ---- BEKKHA (Bangla) ----
// Object-er key sudhu duita jinis hote pare: string ar symbol. Ar kichu na.
// Number, boolean, null - shob key hisebe dile string-e convert hoye jay.
// Tai obj[1] ar obj["1"] ekdom ek-i property. Eta bhule gele bug hoy.
// Jodi object ba number key dorkar hoy, tahole Map use korte hobe.

// ---- CODE ----
const mixedKeyObject = {};
mixedKeyObject[1] = "number diye rakha";
mixedKeyObject[true] = "boolean diye rakha";
mixedKeyObject[null] = "null diye rakha";

console.log("shob key =", Object.keys(mixedKeyObject));
console.log("prottek key-r type =", Object.keys(mixedKeyObject).map(k => typeof k));
console.log("obj[1] === obj['1'] ->", mixedKeyObject[1] === mixedKeyObject["1"]);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Key sudhu string ba symbol; baki shob automatic string-e convert hoye jay.
