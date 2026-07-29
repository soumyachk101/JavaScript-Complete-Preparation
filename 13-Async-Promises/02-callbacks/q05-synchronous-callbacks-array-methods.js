/* =============================================================
   13-Async-Promises / 02-callbacks / Q05
   ============================================================= */

// ---- QUESTION ----
// Are all callbacks asynchronous? What order do array method callbacks run in?

// ---- EXPLANATION ----
// No. Most callbacks in JavaScript are SYNCHRONOUS: forEach, map, filter,
// sort and reduce call your function immediately and finish before the next
// line of your program runs.
// Only APIs built on timers, I/O or promises defer the callback.
// The trap: assuming "callback" means "async" leads people to wrap forEach in
// promise logic that never actually waits for anything.

// ---- CODE ----
console.log("line before forEach");

const priceList = [10, 20, 30];
const collectedPrices = [];

priceList.forEach(function collectPrice(currentPrice, position) {
  collectedPrices.push(position + ":" + currentPrice);
  console.log("inside forEach ->", position, currentPrice);
});

console.log("line after forEach");
console.log("collected already filled ->", collectedPrices.join(", "));

const doubledPrices = priceList.map(function doublePrice(currentPrice) {
  return currentPrice * 2;
});
console.log("map result available immediately ->", doubledPrices.join(", "));

const totalPrice = priceList.reduce(function addPrice(runningTotal, currentPrice) {
  return runningTotal + currentPrice;
}, 0);
console.log("reduce result ->", totalPrice);

console.log("--- now compare with an async callback ---");
setTimeout(function asyncCallback() {
  console.log("setTimeout callback runs last");
}, 0);
console.log("last synchronous line");

// ---- OUTPUT ----
// line before forEach
// inside forEach -> 0 10
// inside forEach -> 1 20
// inside forEach -> 2 30
// line after forEach
// collected already filled -> 0:10, 1:20, 2:30
// map result available immediately -> 20, 40, 60
// reduce result -> 60
// --- now compare with an async callback ---
// last synchronous line
// setTimeout callback runs last

// ---- ANSWER ----
// Array method callbacks are synchronous and complete before the next line;
// only timer, I/O and promise callbacks are deferred.
