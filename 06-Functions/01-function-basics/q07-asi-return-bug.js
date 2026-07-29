/* =============================================================
   06-Functions / 01-function-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does putting the returned value on the next line after return break the code?

// ---- BEKKHA (Bangla) ----
// ASI mane Automatic Semicolon Insertion - JavaScript nijei semicolon boshiye dey.
// `return` er por jodi sei line-e ar kichu na thake, engine sathe sathe
// `return;` bhebe nay, ar niche-r line ta orphan hoye jay.
// Tai value undefined ashe, kono error-o dekhay na - eta silent bug.
// Solution: return-er sathe eki line-e value rakho, ba `(` sathe sathe kholo.

// ---- CODE ----
function brokenTotal(unitPrice, quantity) {
  return
    unitPrice * quantity;
}

function correctTotal(unitPrice, quantity) {
  return unitPrice * quantity;
}

function correctObject(userName) {
  return {
    name: userName,
  };
}

console.log("broken ->", brokenTotal(100, 3));
console.log("correct ->", correctTotal(100, 3));
console.log("object ->", correctObject("Soumya"));

// ---- OUTPUT ----
// broken -> undefined
// correct -> 300
// object -> { name: 'Soumya' }

// ---- UTTOR (short answer) ----
// return-er por line break dile ASI semicolon boshay, tai undefined ashe.
