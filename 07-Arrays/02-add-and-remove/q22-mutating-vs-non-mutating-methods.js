/* =============================================================
   07-Arrays / 02-add-and-remove / Q22
   ============================================================= */

// ---- QUESTION ----
// Build one demo that runs every common mutating method (push, pop, shift, unshift,
// splice, sort, reverse, fill) and every non-mutating one (slice, concat, map, filter,
// toSpliced, with, toSorted, toReversed), proving which ones change the original array.

// ---- EXPLANATION ----
// Mutating methods change the original array: push, pop, shift, unshift, splice, sort, reverse, fill.
// Non-mutating methods return a new array: slice, concat, map, filter, toSpliced, with, toSorted, toReversed.
// Easy rule: the newer methods starting with "to" (toSorted, toReversed, toSpliced) are all safe.
// Big trap: sort() and reverse() look like they "return" something, but they actually mutate the original.
// In this demo, the array is freshly recreated before every test, making it easy to compare results.

// ---- CODE ----
function makeFreshList() {
  return [30, 10, 20];
}

const mutatingChecks = [
  ["push", (list) => list.push(40)],
  ["pop", (list) => list.pop()],
  ["shift", (list) => list.shift()],
  ["unshift", (list) => list.unshift(5)],
  ["splice", (list) => list.splice(1, 1)],
  ["sort", (list) => list.sort((first, second) => first - second)],
  ["reverse", (list) => list.reverse()],
  ["fill", (list) => list.fill(0)],
];

const nonMutatingChecks = [
  ["slice", (list) => list.slice(1)],
  ["concat", (list) => list.concat([99])],
  ["map", (list) => list.map((currentItem) => currentItem * 2)],
  ["filter", (list) => list.filter((currentItem) => currentItem > 15)],
  ["toSpliced", (list) => list.toSpliced(1, 1)],
  ["with", (list) => list.with(0, 7)],
  ["toSorted", (list) => list.toSorted((first, second) => first - second)],
  ["toReversed", (list) => list.toReversed()],
];

console.log("MUTATING methods (original changes):");
for (const [methodName, runMethod] of mutatingChecks) {
  const numberList = makeFreshList();
  const before = JSON.stringify(numberList);
  runMethod(numberList);
  const after = JSON.stringify(numberList);
  console.log(`  ${methodName.padEnd(10)} before ${before} -> after ${after} | changed: ${before !== after}`);
}

console.log("NON-MUTATING methods (original safe):");
for (const [methodName, runMethod] of nonMutatingChecks) {
  const numberList = makeFreshList();
  const before = JSON.stringify(numberList);
  const producedList = runMethod(numberList);
  const after = JSON.stringify(numberList);
  console.log(`  ${methodName.padEnd(10)} result ${JSON.stringify(producedList)} | original ${after} | changed: ${before !== after}`);
}

// ---- OUTPUT ----
// MUTATING methods (original changes):
//   push       before [30,10,20] -> after [30,10,20,40] | changed: true
//   pop        before [30,10,20] -> after [30,10] | changed: true
//   shift      before [30,10,20] -> after [10,20] | changed: true
//   unshift    before [30,10,20] -> after [5,30,10,20] | changed: true
//   splice     before [30,10,20] -> after [30,20] | changed: true
//   sort       before [30,10,20] -> after [10,20,30] | changed: true
//   reverse    before [30,10,20] -> after [20,10,30] | changed: true
//   fill       before [30,10,20] -> after [0,0,0] | changed: true
// NON-MUTATING methods (original safe):
//   slice      result [10,20] | original [30,10,20] | changed: false
//   concat     result [30,10,20,99] | original [30,10,20] | changed: false
//   map        result [60,20,40] | original [30,10,20] | changed: false
//   filter     result [30,20] | original [30,10,20] | changed: false
//   toSpliced  result [30,20] | original [30,10,20] | changed: false
//   with       result [7,10,20] | original [30,10,20] | changed: false
//   toSorted   result [10,20,30] | original [30,10,20] | changed: false
//   toReversed result [20,10,30] | original [30,10,20] | changed: false

// ---- ANSWER ----
// push, pop, shift, unshift, splice, sort, reverse, fill change the original.
// slice, concat, map, filter, toSpliced, with, toSorted, toReversed give a new array.
