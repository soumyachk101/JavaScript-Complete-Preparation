/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q17
   ============================================================= */

// ---- QUESTION ----
// What is a guard clause, and how does it flatten deeply nested `if / else`
// code inside a function?

// ---- BEKKHA (Bangla) ----
// Guard clause mane: bhul / edge case gulo agei check kore taratari return koro.
// Tokhon function-er baki ongsho "happy path" hoye jay, kono nesting lage na.
// Nested version-e prottek check-er jonno ekta notun brace layer bare.
// Guard version-e sob check flat, ekdom uporer dike, porte onek sohoj.
// Behaviour ek-i, sudhu readability onek bhalo hoy.

// ---- CODE ----
function checkoutNested(user) {
  if (user) {
    if (user.isLoggedIn) {
      if (user.cartItems > 0) {
        if (user.balance >= 100) {
          return "Order placed for " + user.name;
        } else {
          return "Balance kom";
        }
      } else {
        return "Cart khali";
      }
    } else {
      return "Login koro";
    }
  } else {
    return "User nei";
  }
}

function checkoutGuard(user) {
  if (!user) return "User nei";
  if (!user.isLoggedIn) return "Login koro";
  if (user.cartItems === 0) return "Cart khali";
  if (user.balance < 100) return "Balance kom";
  return "Order placed for " + user.name;
}

const testUsers = [
  null,
  { name: "Rahim", isLoggedIn: false, cartItems: 2, balance: 500 },
  { name: "Karim", isLoggedIn: true, cartItems: 0, balance: 500 },
  { name: "Sumi", isLoggedIn: true, cartItems: 3, balance: 50 },
  { name: "Nadia", isLoggedIn: true, cartItems: 3, balance: 900 }
];

for (let index = 0; index < testUsers.length; index++) {
  const user = testUsers[index];
  const nestedResult = checkoutNested(user);
  const guardResult = checkoutGuard(user);
  console.log("user " + index + " -> nested: " + nestedResult + " | guard: " + guardResult + " | same: " + (nestedResult === guardResult));
}

// ---- OUTPUT ----
// user 0 -> nested: User nei | guard: User nei | same: true
// user 1 -> nested: Login koro | guard: Login koro | same: true
// user 2 -> nested: Cart khali | guard: Cart khali | same: true
// user 3 -> nested: Balance kom | guard: Balance kom | same: true
// user 4 -> nested: Order placed for Nadia | guard: Order placed for Nadia | same: true

// ---- UTTOR (short answer) ----
// Guard clause holo shuru-tei bhul case check kore taratari return kore deoa.
// Ete deep if/else nesting flat hoye jay, result same kintu code onek poriskar.
