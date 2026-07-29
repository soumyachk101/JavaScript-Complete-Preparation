/* =============================================================
   09-Objects / 07-map-set-vs-object / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you convert a Map into a plain object?

// ---- EXPLANATION ----
// Object.fromEntries(map) does it in one call, because a Map already yields
// [key, value] pairs and that is exactly what fromEntries expects.
// You mostly need this right before JSON.stringify, since JSON.stringify on a
// Map gives {} — it does not know how to serialise Map entries.
// Common trap: non-string keys. Object.fromEntries turns the number 7 into the
// property "7", so the round trip back to a Map does not give the original key
// types unless you convert them yourself.

// ---- CODE ----
const stockMap = new Map([
  ["apple", 12],
  ["banana", 30],
]);

const stockObject = Object.fromEntries(stockMap);
console.log("converted object =", stockObject);
console.log("JSON of the object =", JSON.stringify(stockObject));
console.log("JSON of the map directly =", JSON.stringify(stockMap));

const numericKeyMap = new Map([
  [7, "seven"],
  [8, "eight"],
]);
const numericKeyObject = Object.fromEntries(numericKeyMap);
console.log("numeric keys became strings =", Object.keys(numericKeyObject));
console.log("typeof first key =", typeof Object.keys(numericKeyObject)[0]);

// ---- OUTPUT ----
// converted object = { apple: 12, banana: 30 }
// JSON of the object = {"apple":12,"banana":30}
// JSON of the map directly = {}
// numeric keys became strings = [ '7', '8' ]
// typeof first key = string

// ---- ANSWER ----
// Use Object.fromEntries(map); remember it stringifies every key and that JSON.stringify on a Map itself gives {}.
