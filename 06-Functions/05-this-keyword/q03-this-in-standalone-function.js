/* =============================================================
   06-Functions / 05-this-keyword / Q03
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a plain function called without any object, in a normal Node file?

// ---- BEKKHA (Bangla) ----
// Kono object chara sudhu functionName() likhe call korle, non-strict mode-e
// `this` hoye jay globalThis. Ekta CommonJS .js file default non-strict, tai
// ekhane globalThis pawa jay. Bipod holo bhul kore global object-e property
// likhe fela. Note: globalThis khub boro object, tai puro print korte nei.

// ---- CODE ----
function checkStandaloneThis() {
  console.log("typeof this ->", typeof this);
  console.log("this === globalThis ->", this === globalThis);
}

checkStandaloneThis();

// ---- OUTPUT ----
// typeof this -> object
// this === globalThis -> true

// ---- UTTOR (short answer) ----
// Standalone call-e non-strict mode-e `this` hoy globalThis.
