/* =============================================================
   12-ES6-Features / 04-destructuring / Q16
   ============================================================= */

// ---- QUESTION ----
// How can the caller of a function destructure the value it returns, instead
// of storing it first and then pulling fields out?

// ---- EXPLANATION ----
// A function call is just an expression, and destructuring works on any
// expression that produces an array or object, so you can put the call
// straight on the right-hand side of a pattern.
// This matters because a function is otherwise limited to one return value -
// returning an array or object is how JavaScript simulates multiple return
// values, and destructuring is how the caller unpacks them.
// Which shape you pick changes how callers read it: an array return is
// positional (order matters), an object return is named (order is free and
// self-documenting).
// The trap is the same one array and object destructuring always carry - reorder
// an array pattern's names and you silently get the wrong value; an object
// pattern is immune to that because it matches by name.

// ---- CODE ----
function getMinAndMax(numberList) {
  return [Math.min(...numberList), Math.max(...numberList)];
}

function getStats(numberList) {
  return {
    min: Math.min(...numberList),
    max: Math.max(...numberList),
    count: numberList.length,
  };
}

const temperatureReadings = [22, 31, 19, 27, 15];

// old way - store the return value, then pull fields out on separate lines
const minMaxArray = getMinAndMax(temperatureReadings);
const oldMinimum = minMaxArray[0];
const oldMaximum = minMaxArray[1];
console.log("old way (array return):", oldMinimum, oldMaximum);

// new way - destructure the array return value directly at the call site
const [minimumTemperature, maximumTemperature] = getMinAndMax(temperatureReadings);
console.log("new way (array return):", minimumTemperature, maximumTemperature);

// object return value, destructured by name instead of position
const { min: statsMin, max: statsMax, count: readingCount } = getStats(temperatureReadings);
console.log("object return:", statsMin, statsMax, readingCount);

// the array pattern still matches by position, so naming the first slot "max"
// does not make it the maximum - it silently holds the minimum instead
const [wronglyNamedMax, wronglyNamedMin] = getMinAndMax(temperatureReadings);
console.log("misleading names in array pattern (bug):", wronglyNamedMax, wronglyNamedMin);

// the object pattern matches by key name, so swapping which side the rename
// targets still fetches the correct property either way
const { max: reorderedMax, min: reorderedMin } = getStats(temperatureReadings);
console.log("reordered object pattern (safe):", reorderedMax, reorderedMin);

// ---- OUTPUT ----
// old way (array return): 15 31
// new way (array return): 15 31
// object return: 15 31 5
// misleading names in array pattern (bug): 15 31
// reordered object pattern (safe): 31 15

// ---- ANSWER ----
// Put the function call directly on the right-hand side of a pattern to unpack
// its array or object return value in one line; array returns are positional
// and easy to mis-order, object returns match by name and are safer to reorder.
