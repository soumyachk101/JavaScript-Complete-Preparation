/* =============================================================
   08-Strings / 01-string-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What kinds of expressions can you put inside the ${ } of a template literal?

// ---- BEKKHA (Bangla) ----
// ${} er bhitore jekono expression bosano jay - math, function call,
// ternary, property access - ja value return kore.
// Statement jemon if ba for bosano jay na, karon oigulo value dey na.
// Result-ke automatically string-e convert kora hoy.
// Trap holo: object sorasori bosale "[object Object]" ashe, tai
// JSON.stringify ba specific property use korte hoy.

// ---- CODE ----
const itemPrice = 250;
const itemCount = 3;
const buyerInfo = { name: "Soumya", isMember: true };

function calculateDiscount(totalAmount) {
  return totalAmount > 500 ? totalAmount * 0.1 : 0;
}

const totalAmount = itemPrice * itemCount;

console.log(`math ekhane -> ${itemPrice} x ${itemCount} = ${itemPrice * itemCount}`);
console.log(`function call -> discount ${calculateDiscount(totalAmount)}`);
console.log(`ternary -> ${buyerInfo.isMember ? "member" : "guest"}`);
console.log(`property -> ${buyerInfo.name}`);
console.log(`object sorasori -> ${buyerInfo}`);
console.log(`JSON diye -> ${JSON.stringify(buyerInfo)}`);

// ---- OUTPUT ----
// math ekhane -> 250 x 3 = 750
// function call -> discount 75
// ternary -> member
// property -> Soumya
// object sorasori -> [object Object]
// JSON diye -> {"name":"Soumya","isMember":true}

// ---- UTTOR (short answer) ----
// Jekono expression chole (math, call, ternary), statement chole na.
