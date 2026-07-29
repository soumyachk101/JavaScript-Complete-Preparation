/* =============================================================
   06-Functions / 05-this-keyword / Q05
   ============================================================= */

// ---- QUESTION ----
// How does strict mode change `this` inside a standalone function call?

// ---- BEKKHA (Bangla) ----
// Strict mode-e standalone function call-e `this` globalThis hoy na, hoy undefined.
// Eta bhalo, karon bhul kore global object-e property likhe fela bondho hoy.
// Class-er bhitorer sob code automatically strict, ta-i class method detach korle
// this undefined pawa jay. Ekhane duto version pashapashi dekhano holo.

// ---- CODE ----
function strictStandalone() {
  "use strict";
  console.log("strict mode-e this ->", this);
}

function looseStandalone() {
  console.log("non-strict mode-e this === globalThis ->", this === globalThis);
}

strictStandalone();
looseStandalone();

// ---- OUTPUT ----
// strict mode-e this -> undefined
// non-strict mode-e this === globalThis -> true

// ---- UTTOR (short answer) ----
// Strict mode-e standalone `this` undefined, non-strict-e globalThis.
