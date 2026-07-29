/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q10
   ============================================================= */

// ---- QUESTION ----
// What are the basic rules JavaScript follows when it converts values
// automatically?

// ---- EXPLANATION ----
// Three rules cover almost everything:
// 1. If either side of + is a string, the other side becomes a string.
// 2. Every other arithmetic operator converts both sides to numbers.
// 3. An object converts by calling valueOf first, then toString - which is why
//    an array becomes its comma-joined text.

// ---- CODE ----
console.log("1 + '2'   :", 1 + "2");
console.log("1 - '2'   :", 1 - "2");
console.log("true + 1  :", true + 1);
console.log("null + 1  :", null + 1);
console.log("undefined + 1:", undefined + 1);

console.log("[1,2] + ''      :", [1, 2] + "");
console.log("[] + ''         :", JSON.stringify([] + ""));
console.log("({}) + '' :", ({}) + "");
console.log("[5] * 2         :", [5] * 2);

// ---- OUTPUT ----
// 1 + '2'   : 12
// 1 - '2'   : -1
// true + 1  : 2
// null + 1  : 1
// undefined + 1: NaN
// [1,2] + ''      : 1,2
// [] + ''         : ""
// ({}) + '' : [object Object]
// [5] * 2         : 10

// ---- ANSWER ----
// + prefers strings, other operators prefer numbers, and objects convert via
// valueOf then toString.
