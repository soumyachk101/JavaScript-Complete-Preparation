/* =============================================================
   12-ES6-Features / 04-destructuring / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you skip array elements you do not care about while destructuring?

// ---- EXPLANATION ----
// You leave a hole in the pattern: write a comma with nothing before it and the
// matching position is consumed but not bound to any name.
// This exists so a positional pattern can reach a later element without forcing
// you to invent throwaway names for the ones in between.
// Each comma advances exactly one position, so two commas in a row skip one
// element and three skip two.
// The trap is miscounting commas - the mistake is invisible because you still
// get a value, just the wrong one.

// ---- CODE ----
const raceFinishers = ["Amit", "Bela", "Chandan", "Dipa"];

const [, secondPlace] = raceFinishers;
console.log("second place:", secondPlace);

const [, , thirdPlace] = raceFinishers;
console.log("third place:", thirdPlace);

const [winner, , , lastPlace] = raceFinishers;
console.log("winner and last:", winner, lastPlace);

// a trailing hole is harmless - it just consumes a position
const [firstFinisher, ] = raceFinishers;
console.log("first finisher:", firstFinisher);

// skipping past the end gives undefined, not an error
const [, , , , fifthFinisher] = raceFinishers;
console.log("fifth finisher:", fifthFinisher);

// ---- OUTPUT ----
// second place: Bela
// third place: Chandan
// winner and last: Amit Dipa
// first finisher: Amit
// fifth finisher: undefined

// ---- ANSWER ----
// Put an empty slot (a bare comma) in the pattern for every element you want to
// skip; reading past the end yields undefined rather than an error.
