/* =============================================================
   06-Functions / 04-scope-and-closure / Q07
   ============================================================= */

// ---- QUESTION ----
// Can an inner function read and also modify a variable that belongs to its outer function?

// ---- EXPLANATION ----
// An inner function can both read AND update the outer function's variable, because it gets it via the scope chain.
// There's no copy - the inner function works on the original variable, so changes are visible outside too.
// This is the basis of closure - an inner function holds onto outer variables.
// Common bug: declaring the same name with let/const inside the inner function
// doesn't update the outer one, it creates a new shadow variable instead.
// To update, you must not re-declare the name, just assign directly.

// ---- CODE ----
function orderProcessor() {
  let orderStatus = "pending";
  let totalItems = 2;

  function markShipped() {
    orderStatus = "shipped";
    totalItems = totalItems + 1;
    console.log("inside markShipped, orderStatus ->", orderStatus);
  }

  function accidentalShadow() {
    let orderStatus = "cancelled";
    console.log("inside accidentalShadow, local orderStatus ->", orderStatus);
  }

  console.log("before inner call, orderStatus ->", orderStatus);
  markShipped();
  console.log("after inner call, orderStatus ->", orderStatus);
  console.log("after inner call, totalItems ->", totalItems);

  accidentalShadow();
  console.log("outer value untouched by shadow ->", orderStatus);
}

orderProcessor();

// ---- OUTPUT ----
// before inner call, orderStatus -> pending
// inside markShipped, orderStatus -> shipped
// after inner call, orderStatus -> shipped
// after inner call, totalItems -> 3
// inside accidentalShadow, local orderStatus -> cancelled
// outer value untouched by shadow -> shipped

// ---- ANSWER ----
// An inner function can both read and change an outer variable, as long as that name isn't redeclared with let/const.
