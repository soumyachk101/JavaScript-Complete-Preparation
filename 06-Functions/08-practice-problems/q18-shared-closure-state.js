/* =============================================================
   06-Functions / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// A factory returns three closures that all read and write the same variable.
// What does the sequence of calls print, and do two counters share state?

// ---- BEKKHA (Bangla) ----
// Ekbar `createSharedCounter()` call korle ekta scope toiri hoy ar oi scope er
// `sharedCount` teenta function-e SHARE hoy -- increment, reset, read sobai ekei
// variable dekhe.
// Kintu duibar call korle DUITA alada scope hoy, tai firstCounter ar secondCounter
// er kono somporko nei.
// Common bug: mone kora ekta counter barale onno tao barbe, ba `sharedCount` ke
// factory er baire rekhe sob instance er state mix kore fela.

// ---- CODE ----
function createSharedCounter() {
  let sharedCount = 0;

  return {
    increment: function () {
      sharedCount = sharedCount + 1;
      return sharedCount;
    },
    reset: function () {
      sharedCount = 0;
      return sharedCount;
    },
    read: function () {
      return sharedCount;
    },
  };
}

const firstCounter = createSharedCounter();
const secondCounter = createSharedCounter();

console.log("first increment ->", firstCounter.increment());
console.log("first increment ->", firstCounter.increment());
console.log("second read ->", secondCounter.read());
console.log("first read ->", firstCounter.read());
console.log("first reset ->", firstCounter.reset());
console.log("first read after reset ->", firstCounter.read());

// ---- OUTPUT ----
// first increment -> 1
// first increment -> 2
// second read -> 0
// first read -> 2
// first reset -> 0
// first read after reset -> 0

// ---- UTTOR (short answer) ----
// Ek factory call er sob closure ekei variable share kore.
// Alada call = alada scope = alada state, kono mixing nei.
