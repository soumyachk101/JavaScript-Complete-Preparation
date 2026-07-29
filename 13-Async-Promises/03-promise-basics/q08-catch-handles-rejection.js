/* =============================================================
   13-Async-Promises / 03-promise-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How does .catch handle a rejection, and where should you place it in a chain?

// ---- EXPLANATION ----
// .catch(handler) runs when the promise before it in the chain rejects, and it
// receives the rejection reason. A rejection travels down the chain skipping every
// .then success callback until it finds a catch.
// Put the catch at the END of the chain so it covers every earlier step.
// The trap is putting the catch in the middle: steps added after it are then left
// unprotected.

// ---- CODE ----
function parseConfigText(rawText) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (rawText.length === 0) {
        reject(new Error("config text is empty"));
        return;
      }
      resolve(rawText.toUpperCase());
    }, 10);
  });
}

parseConfigText("mode=fast")
  .then(function (parsedText) {
    console.log("step one output  :", parsedText);
    return parsedText.length;
  })
  .then(function (textLength) {
    console.log("step two output  :", textLength);
  })
  .catch(function (failureReason) {
    console.log("never reached    :", failureReason.message);
  });

parseConfigText("")
  .then(function (parsedText) {
    console.log("skipped success  :", parsedText);
  })
  .catch(function (failureReason) {
    console.log("catch handled    :", failureReason.message);
  });

// ---- OUTPUT ----
// step one output  : MODE=FAST
// step two output  : 9
// catch handled    : config text is empty

// ---- ANSWER ----
// .catch receives the rejection reason and runs instead of the skipped success
// callbacks; place it at the end of the chain so it covers every step.
