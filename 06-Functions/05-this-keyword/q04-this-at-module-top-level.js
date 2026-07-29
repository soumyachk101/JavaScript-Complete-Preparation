/* =============================================================
   06-Functions / 05-this-keyword / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the value of `this` at the top level of a Node CommonJS module?

// ---- EXPLANATION ----
// In the browser, top-level `this` is window, but in Node a .js file is
// actually wrapped inside a function. So top-level `this` is module.exports,
// which starts as an empty object {}. Many beginners assume it would be
// globalThis - that's the common mistake.

// ---- CODE ----
console.log("typeof this ->", typeof this);
console.log("this === module.exports ->", this === module.exports);
console.log("this === globalThis ->", this === globalThis);
console.log("this-er value ->", this);

// ---- OUTPUT ----
// typeof this -> object
// this === module.exports -> true
// this === globalThis -> false
// this-er value -> {}

// ---- ANSWER ----
// At the top level of a Node module, `this` means module.exports, an empty object {}.
