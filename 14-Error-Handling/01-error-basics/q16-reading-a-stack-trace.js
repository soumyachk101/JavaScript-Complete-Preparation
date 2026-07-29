/* =============================================================
   14-Error-Handling / 01-error-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you read a stack trace to find out which function actually failed?

// ---- EXPLANATION ----
// A stack trace lists call frames innermost first, so the line right after the
// message names the function where the error was created. Reading downwards
// shows who called it, and who called that, all the way to the top level.
// Rather than printing the raw text, which contains machine paths, we pick out
// the function names. The trap is reading a trace bottom-up and blaming the
// wrong function.

// ---- CODE ----
function chargeCard() {
  throw new Error("card declined");
}

function completeCheckout() {
  chargeCard();
}

function handleRequest() {
  completeCheckout();
}

try {
  handleRequest();
} catch (failure) {
  const frameLines = failure.stack.split("\n").slice(1);
  const functionNames = frameLines
    .map((frameLine) => frameLine.trim().split(" ")[1])
    .filter((functionName) => typeof functionName === "string");

  console.log("message line   :", failure.stack.split("\n")[0]);
  console.log("innermost frame:", functionNames[0]);
  console.log("its caller     :", functionNames[1]);
  console.log("caller's caller:", functionNames[2]);
  console.log("frames captured is at least three?", frameLines.length >= 3);
}

// ---- OUTPUT ----
// message line   : Error: card declined
// innermost frame: chargeCard
// its caller     : completeCheckout
// caller's caller: handleRequest
// frames captured is at least three? true

// ---- ANSWER ----
// Stack frames are listed innermost first, so the frame directly under the
// message names the function that failed and the ones below name its callers.
