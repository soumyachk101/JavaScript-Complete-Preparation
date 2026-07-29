/* =============================================================
   13-Async-Promises / 03-promise-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// Can you still attach .then to a promise that settled a long time ago?

// ---- EXPLANATION ----
// Yes. A settled promise keeps its result forever, so any handler attached later
// runs almost immediately with that stored value.
// You can attach as many handlers as you like, and each one receives the same
// value; they run in the order they were attached.
// The trap is with rejections - a .catch attached too late may arrive after Node
// has already reported the rejection as unhandled.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

const settledPromise = Promise.resolve("stored result");

settledPromise.then(function (firstRead) {
  console.log("handler attached early :", firstRead);
});

settledPromise.then(function (secondRead) {
  console.log("second early handler   :", secondRead);
});

delay(20).then(function () {
  settledPromise.then(function (lateRead) {
    console.log("handler attached late  :", lateRead);
  });
});

// ---- OUTPUT ----
// handler attached early : stored result
// second early handler   : stored result
// handler attached late  : stored result

// ---- ANSWER ----
// Yes - a settled promise stores its result permanently, so handlers attached later
// still run, and every attached handler receives the same value.
