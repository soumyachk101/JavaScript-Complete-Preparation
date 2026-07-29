/* =============================================================
   06-Functions / 05-this-keyword / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the value of `this` at the top level of a Node CommonJS module?

// ---- BEKKHA (Bangla) ----
// Browser-e top level `this` hoy window, kintu Node-e ekta .js file asole ekta
// function-er bhitore wrap kora thake. Tai top level `this` hoy module.exports,
// jeta suru-te ekta faka object {}. Onek beginner bhabe eta globalThis hobe -
// eta-i common bhul.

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

// ---- UTTOR (short answer) ----
// Node module-er top level-e `this` mane module.exports, faka object {}.
