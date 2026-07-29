/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q17
   ============================================================= */

// ---- QUESTION ----
// What is a guard clause, and how does it flatten deeply nested `if / else`
// code inside a function?

// ---- EXPLANATION ----
// A guard clause means: check bad/edge cases first and return quickly.
// Then the rest of the function becomes the "happy path", with no nesting needed.
// In a nested version, each check adds another layer of braces.
// In a guard version, all checks are flat, right at the top, and much easier to read.
// The behavior is identical, only the readability is much better.

// ---- CODE ----
function checkoutNested(user) {
  if (user) {
    if (user.isLoggedIn) {
      if (user.cartItems > 0) {
        if (user.balance >= 100) {
          return "Order placed for " + user.name;
        } else {
          return "Balance too low";
        }
      } else {
        return "Cart is empty";
      }
    } else {
      return "Please log in";
    }
  } else {
    return "No user";
  }
}

function checkoutGuard(user) {
  if (!user) return "No user";
  if (!user.isLoggedIn) return "Please log in";
  if (user.cartItems === 0) return "Cart is empty";
  if (user.balance < 100) return "Balance too low";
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
// user 0 -> nested: No user | guard: No user | same: true
// user 1 -> nested: Please log in | guard: Please log in | same: true
// user 2 -> nested: Cart is empty | guard: Cart is empty | same: true
// user 3 -> nested: Balance too low | guard: Balance too low | same: true
// user 4 -> nested: Order placed for Nadia | guard: Order placed for Nadia | same: true

// ---- ANSWER ----
// A guard clause checks bad cases right at the start and returns quickly.
// This flattens deep if/else nesting - the result is the same but the code is much cleaner.
