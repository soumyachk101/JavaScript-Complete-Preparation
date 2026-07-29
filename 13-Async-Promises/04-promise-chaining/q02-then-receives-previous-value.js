/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q02
   ============================================================= */

// ---- QUESTION ----
// What exactly does each .then callback in a chain receive as its argument?

// ---- EXPLANATION ----
// A .then callback receives the value the previous link resolved with, and
// nothing else - it never sees the original promise value again.
// The type can change freely from link to link: number, string, object, and
// so on, because each handler decides what to hand to the next one.
// A handler that returns nothing passes undefined down, which is the source
// of most "why is my value undefined" bugs in chains.

// ---- CODE ----
Promise.resolve(2)
  .then((currentValue) => {
    console.log("handler A received:", currentValue, "| type:", typeof currentValue);
    return currentValue * 5;
  })
  .then((currentValue) => {
    console.log("handler B received:", currentValue, "| type:", typeof currentValue);
    return "value-" + currentValue;
  })
  .then((currentValue) => {
    console.log("handler C received:", currentValue, "| type:", typeof currentValue);
    return { label: currentValue, checked: true };
  })
  .then((currentValue) => {
    console.log("handler D received:", JSON.stringify(currentValue));
    console.log("handler D returns nothing on purpose");
  })
  .then((currentValue) => {
    console.log("handler E received:", currentValue, "| type:", typeof currentValue);
  })
  .catch((caughtError) => {
    console.log("unexpected error:", caughtError.message);
  });

// ---- OUTPUT ----
// handler A received: 2 | type: number
// handler B received: 10 | type: number
// handler C received: value-10 | type: string
// handler D received: {"label":"value-10","checked":true}
// handler D returns nothing on purpose
// handler E received: undefined | type: undefined

// ---- ANSWER ----
// Each handler receives only the value returned by the previous handler, and
// a handler that returns nothing passes undefined to the next one.
