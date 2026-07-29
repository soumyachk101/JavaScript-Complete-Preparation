/* =============================================================
   06-Functions / 07-recursion / Q05
   ============================================================= */

// ---- QUESTION ----
// How does logging before the recursive call differ from logging after it?

// ---- BEKKHA (Bangla) ----
// Recursive call er AGE log korle kaj ta call jaowar somoy hoy -> ascending order.
// Recursive call er PORE log korle kaj ta stack unwind howar somoy hoy -> descending order.
// Karon shobcheye vitorer call age return kore, tarpor baire er call gulo.
// WHY: ei difference bujhle tree traversal e pre-order vs post-order clear hoye jay.
// Common bug: reverse output cheye recursive call er age print kora, ulto result ase.

// ---- CODE ----
function printBeforeCall(currentNumber, limitNumber) {
  if (currentNumber > limitNumber) {
    return;
  }
  console.log("before-call prints: " + currentNumber);
  printBeforeCall(currentNumber + 1, limitNumber);
}

function printAfterCall(currentNumber, limitNumber) {
  if (currentNumber > limitNumber) {
    return;
  }
  printAfterCall(currentNumber + 1, limitNumber);
  console.log("after-call prints: " + currentNumber);
}

console.log("--- log BEFORE the recursive call ---");
printBeforeCall(1, 4);
console.log("--- log AFTER the recursive call ---");
printAfterCall(1, 4);

// ---- OUTPUT ----
// --- log BEFORE the recursive call ---
// before-call prints: 1
// before-call prints: 2
// before-call prints: 3
// before-call prints: 4
// --- log AFTER the recursive call ---
// after-call prints: 4
// after-call prints: 3
// after-call prints: 2
// after-call prints: 1

// ---- UTTOR (short answer) ----
// Call er age log = jaowar pothe (1,2,3,4); call er pore log = ferar pothe (4,3,2,1).
// Ekdom same recursion, sudhu log er position alada.
