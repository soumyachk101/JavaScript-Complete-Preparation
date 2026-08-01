/* =============================================================
   03-Operators / 03-comparison / Q15
   ============================================================= */

// ---- QUESTION ----
// Why are two objects with identical contents not equal?

// ---- EXPLANATION ----
// For objects and arrays, both == and === compare IDENTITY: are these two names
// pointing at the same object in memory?
// Contents are never inspected, so { id: 1 } === { id: 1 } is false while
// "same === same" is true.
// This also affects indexOf, includes and Set membership, which all use identity
// for objects.
// To compare contents you must compare fields yourself, or serialise with
// JSON.stringify (fine for simple, key-ordered data; wrong for Dates, Maps,
// undefined values and different key orders).

// ---- CODE ----
const firstPoint = { xPosition: 1, yPosition: 2 };
const secondPoint = { xPosition: 1, yPosition: 2 };
const aliasOfFirst = firstPoint;

console.log("firstPoint === secondPoint :", firstPoint === secondPoint);
console.log("firstPoint == secondPoint  :", firstPoint == secondPoint);
console.log("firstPoint === aliasOfFirst:", firstPoint === aliasOfFirst);
console.log("[1,2] === [1,2]            :", [1, 2] === [1, 2]);

// Identity affects array and Set lookups.
const pointList = [firstPoint];
console.log("includes(secondPoint):", pointList.includes(secondPoint));
console.log("includes(firstPoint) :", pointList.includes(firstPoint));

// Comparing by content.
console.log("JSON compare        :", JSON.stringify(firstPoint) === JSON.stringify(secondPoint));
console.log("key order matters   :", JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 }));

function sameCoordinates(leftPoint, rightPoint) {
  return leftPoint.xPosition === rightPoint.xPosition && leftPoint.yPosition === rightPoint.yPosition;
}
console.log("field compare       :", sameCoordinates(firstPoint, secondPoint));

// ---- OUTPUT ----
// firstPoint === secondPoint : false
// firstPoint == secondPoint  : false
// firstPoint === aliasOfFirst: true
// [1,2] === [1,2]            : false
// includes(secondPoint): false
// includes(firstPoint) : true
// JSON compare        : true
// key order matters   : false
// field compare       : true

// ---- ANSWER ----
// Objects compare by reference, not content, so build a field-by-field check
// when you need value equality.
