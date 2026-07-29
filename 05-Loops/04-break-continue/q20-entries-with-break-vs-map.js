/* =============================================================
   05-Loops / 04-break-continue / Q20
   ============================================================= */

// ---- QUESTION ----
// Why can you break inside for...of with entries() but not inside .map()?

// ---- EXPLANATION ----
// array.entries() returns an iterator of index and value pairs, and for...of is
// a real loop statement, so break and continue are legal there and stop the
// iteration immediately.
// .map() is a method that calls a callback function for every element. The
// callback is a function body, not a loop body, so break is a syntax error
// inside it and there is no way to end the map early.
// Real-world use: pick for...of whenever the scan may need to stop early.

// ---- CODE ----
const temperatureList = [18, 21, 35, 24, 39];

for (const [currentIndex, currentTemperature] of temperatureList.entries()) {
  if (currentTemperature > 30) {
    console.log("too hot at index", currentIndex, "value", currentTemperature);
    break;
  }
  console.log("index", currentIndex, "is fine at", currentTemperature);
}

// map cannot break, so it always visits every element
const mapVisitLog = [];
temperatureList.map((currentTemperature) => {
  mapVisitLog.push(currentTemperature);
  return currentTemperature;
});
console.log("map visited every element:", mapVisitLog);

// ---- OUTPUT ----
// index 0 is fine at 18
// index 1 is fine at 21
// too hot at index 2 value 35
// map visited every element: [ 18, 21, 35, 24, 39 ]

// ---- ANSWER ----
// for...of is a loop so break applies to it, while .map() runs a callback
// function that break cannot exit, so map always visits every element.
