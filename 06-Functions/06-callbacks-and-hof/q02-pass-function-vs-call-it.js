/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between passing a function reference and calling the function, and why do the extra parentheses break a callback?

// ---- BEKKHA (Bangla) ----
// functionName holo reference - manuscript ta hate dhorie dilam, ekhono chole ni.
// functionName() holo call - ekhoni run kore tar return value diye dey.
// Callback e amra reference chai, karon outer function decide korbe kokhon chalabe.
// Common bug: setTimeout(sayHello(), 100) likhle sayHello ekhoni cholbe ar setTimeout
// undefined pabe, tai 100ms pore kichui hobe na.
// Mone rakho: paren () = "ekhoni chalao", paren chara = "eta rakho, pore chalabe".

// ---- CODE ----
function sayHello() {
  return "hello from sayHello";
}

const functionReference = sayHello;
const functionResult = sayHello();

console.log("typeof functionReference:", typeof functionReference);
console.log("typeof functionResult:", typeof functionResult);
console.log("calling the stored reference gives:", functionReference());

function runTwice(taskCallback) {
  if (typeof taskCallback !== "function") {
    return "runTwice needs a function, but got: " + typeof taskCallback;
  }
  return taskCallback() + " | " + taskCallback();
}

console.log("correct - passing reference:", runTwice(sayHello));
console.log("wrong - passing result:", runTwice(sayHello()));

try {
  // the classic missing-parens bug, but in reverse: calling a string
  const brokenCallback = sayHello();
  brokenCallback();
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// sayHello = reference (pore chalabo), sayHello() = ekhoni chalao ar value dao.
// Callback e sob somoy reference pathabe.
