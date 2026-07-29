/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is a small try block better than wrapping the whole function body?

// ---- EXPLANATION ----
// A wide try block catches every error from every line inside it, including
// programmer bugs such as calling a method that does not exist.
// The catch block then reports the wrong cause, and a genuine bug quietly
// turns into a friendly fallback message that nobody investigates.
// Keep the try around the one operation you expect to fail, and let the rest
// of the code run outside it where real bugs stay loud.

// ---- CODE ----
const rawPayload = '{"userName":"ada","score":42}';

console.log("too broad:");
try {
  const widelyParsed = JSON.parse(rawPayload);
  console.log("  score doubled:", widelyParsed.score * 2);
  widelyParsed.userName.toUpperCaseTypo();
} catch (error) {
  console.log("  the catch blames the input, but really caught:", error.name);
}

console.log("narrow:");
let narrowlyParsed;
try {
  narrowlyParsed = JSON.parse(rawPayload);
} catch (error) {
  console.log("  input really was bad:", error.name);
  narrowlyParsed = null;
}

if (narrowlyParsed) {
  console.log("  parsing is the only guarded step, score doubled:", narrowlyParsed.score * 2);
  console.log("  a typo below this line would now be reported as the bug it is");
}

// ---- OUTPUT ----
// too broad:
//   score doubled: 84
//   the catch blames the input, but really caught: TypeError
// narrow:
//   parsing is the only guarded step, score doubled: 84
//   a typo below this line would now be reported as the bug it is

// ---- ANSWER ----
// Guard only the operation that can realistically fail; a wide try block
// disguises programmer bugs as expected errors.
