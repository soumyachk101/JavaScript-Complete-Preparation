/* =============================================================
   04-Conditionals / 04-ternary-operator / Q10
   ============================================================= */

// ---- QUESTION ----
// Why does mixing string concatenation with a ternary give the wrong result
// unless you add parentheses?

// ---- BEKKHA (Bangla) ----
// + operator-er precedence ternary-r cheye beshi.
// Tai "Status: " + isActive ? "on" : "off" prothome string join kore.
// Sei joined string sob somoy truthy, tai always "on" pao.
// Fix: ternary-ke bracket-er bhitore rakho, tahole age evaluate hobe.

// ---- CODE ----
const isActive = false;
console.log("isActive =", isActive);

// Wrong way: no parentheses
const wrongLabel = "Status: " + isActive ? "on" : "off";
console.log("wrong ->", wrongLabel);

// Why: the + happens first
console.log('("Status: " + isActive) =', "Status: " + isActive);
console.log("that string is truthy ->", Boolean("Status: " + isActive));

// Right way: parentheses around the ternary
const rightLabel = "Status: " + (isActive ? "on" : "off");
console.log("right ->", rightLabel);

// ---- OUTPUT ----
// isActive = false
// wrong -> on
// ("Status: " + isActive) = Status: false
// that string is truthy -> true
// right -> Status: off

// ---- UTTOR (short answer) ----
// + er precedence ternary-r cheye beshi, tai age concat hoye jay.
// Ternary-ke bracket-e mure dao: "Status: " + (isActive ? "on" : "off").
