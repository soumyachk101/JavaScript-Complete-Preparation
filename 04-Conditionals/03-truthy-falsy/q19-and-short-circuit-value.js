/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q19
   ============================================================= */

// ---- QUESTION ----
// What does the `&&` operator actually return in JavaScript, and why is the
// result often not a boolean at all?

// ---- BEKKHA (Bangla) ----
// a && b boolean return kore na - eta ekta OPERAND return kore.
// a falsy hole a-i return hoy (b evaluate-i hoy na) - eta short circuit.
// a truthy hole b return hoy.
// Same bhabe a || b: a truthy hole a, na hole b.
// React-e {count && <List/>} likhle count 0 hole screen-e 0 chhape - ei karone.
// Boolean chaile !!( ... ) ba comparison likho.

// ---- CODE ----
console.log('"hello" && "world" =', "hello" && "world");
console.log('"" && "world" =', JSON.stringify("" && "world"));
console.log("0 && 100 =", 0 && 100);
console.log("5 && 100 =", 5 && 100);

console.log("null && anything =", null && "never reached");
console.log('"a" || "b" =', "a" || "b");
console.log('"" || "b" =', "" || "b");

function loadHeavyData() {
  console.log("  loadHeavyData() call holo");
  return "big data";
}

const isLoggedIn = false;
const dataIfLoggedIn = isLoggedIn && loadHeavyData();
console.log("isLoggedIn false -> function call-i holo na, result:", dataIfLoggedIn);

const isAdmin = true;
const dataIfAdmin = isAdmin && loadHeavyData();
console.log("isAdmin true -> result:", dataIfAdmin);

const itemCount = 0;
console.log("itemCount && 'ache' =", itemCount && "ache", "(0 chhaplo, string noy)");
console.log("Boolean version:", Boolean(itemCount && "ache"));

// ---- OUTPUT ----
// "hello" && "world" = world
// "" && "world" = ""
// 0 && 100 = 0
// 5 && 100 = 100
// null && anything = null
// "a" || "b" = a
// "" || "b" = b
// isLoggedIn false -> function call-i holo na, result: false
//   loadHeavyData() call holo
// isAdmin true -> result: big data
// itemCount && 'ache' = 0 (0 chhaplo, string noy)
// Boolean version: false

// ---- UTTOR (short answer) ----
// && falsy hole bam-er value, truthy hole dan-er value return kore - boolean noy.
// Short circuit-er karone dan pasher expression onek somoy chole-i na.
